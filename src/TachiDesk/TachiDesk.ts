import {
    ContentRating,
    DiscoverSectionType,
    EndOfPageResults,
    Form,
    type Chapter,
    type ChapterDetails,
    type ChapterReadActionQueueProcessingResult,
    type DiscoverSection,
    type DiscoverSectionItem,
    type ExtensionImpl,
    type FormSectionElement,
    type MangaInfo,
    type ManagedCollection,
    type ManagedCollectionChange,
    type ManagedCollectionChangeFailure,
    type ManagedCollectionItems,
    type MangaProgress,
    type Metadata,
    type PagedResults,
    type SearchQuery,
    type SearchResultItem,
    type SortingOption,
    type SourceManga,
    type TagSection,
    type TrackedMangaChapterReadAction,
} from "@paperback/types";

import type TachiDeskConfig from "./pbconfig.js";
import { SettingsForm } from "./Settings.js";
import {
    AuthInterceptor,
    DEFAULT_MANGA_PER_ROW,
    fetchServerCategories,
    fetchServerSources,
    getCategoryRowState,
    getCategoryRowStyle,
    getMangaPerRow,
    getSelectedCategories,
    getSelectedSources,
    getServerCategories,
    getServerSources,
    getServerURL,
    getSourceNameFromId,
    getSourceRowState,
    getSourceRowStyle,
    getUpdatedRowState,
    getUpdatedRowStyle,
    graphqlRequest,
    GraphQLRateLimiter,
    setSelectedCategories,
    setSelectedSources,
    setServerCategories,
    setServerSources,
    testGraphQL,
    v1Migration,
} from "./Common.js";

// =================================================================
// GraphQL Query / Mutation Definitions
// =================================================================

const GQL_GET_MANGA = `
    query GetManga($id: Int!) {
        manga(id: $id) {
            id
            title
            author
            artist
            description
            genre
            status
            thumbnailUrl
            lastFetchedAt
            source {
                isNsfw
            }
        }
    }
`;

const GQL_GET_CATEGORIES = `
    query GetCategories {
        categories {
            nodes {
                id
                name
            }
        }
    }
`;

const GQL_UPDATE_MANGA_CATEGORIES = `
    mutation UpdateMangaCategories(
        $id: Int!
        $add: [Int!]
        $remove: [Int!]
    ) {
        updateMangaCategories(
            input: { id: $id, patch: { addToCategories: $add, removeFromCategories: $remove } }
        ) {
            manga {
                id
            }
        }
    }
`;

const GQL_SET_MANGA_IN_LIBRARY = `
    mutation SetMangaInLibrary($id: Int!) {
        updateManga(input: { id: $id, patch: { inLibrary: true } }) {
            manga {
                id
            }
        }
    }
`;

const GQL_GET_MANGA_ONLINE_FETCH = `
    mutation FetchManga($id: Int!) {
        fetchManga(input: { id: $id }) {
            manga {
                id
                title
                lastFetchedAt
            }
        }
    }
`;

const GQL_GET_CHAPTERS = `
    query GetChapters($mangaId: Int!) {
        chapters(condition: { mangaId: $mangaId }, orderBy: SOURCE_ORDER, orderByType: DESC) {
            nodes {
                id
                sourceOrder
                name
                chapterNumber
                uploadDate
                pageCount
                mangaId
            }
        }
    }
`;

const GQL_FETCH_CHAPTERS = `
    mutation FetchChapters($mangaId: Int!) {
        fetchChapters(input: { mangaId: $mangaId }) {
            chapters {
                id
                sourceOrder
            }
        }
    }
`;

const GQL_GET_CHAPTER = `
    query GetChapter($mangaId: Int!, $sourceOrder: Int!) {
        chapters(condition: { mangaId: $mangaId, sourceOrder: $sourceOrder }, first: 1) {
            nodes {
                id
                sourceOrder
                name
                chapterNumber
                pageCount
                mangaId
            }
        }
    }
`;

const GQL_FETCH_CHAPTER_PAGES = `
    mutation FetchChapterPages($chapterId: Int!) {
        fetchChapterPages(input: { chapterId: $chapterId }) {
            pages
        }
    }
`;

const GQL_GET_RECENT_CHAPTERS = `
    query GetRecentChapters($offset: Int, $first: Int) {
        chapters(
            condition: { isDownloaded: false }
            orderBy: FETCHED_AT
            orderByType: DESC
            offset: $offset
            first: $first
        ) {
            nodes {
                id
                name
                manga {
                    id
                    title
                    thumbnailUrl
                }
            }
            pageInfo {
                hasNextPage
            }
        }
    }
`;

const GQL_GET_CATEGORY_MANGAS = `
    query GetCategoryMangas($categoryId: Int!) {
        category(id: $categoryId) {
            id
            name
            mangas {
                nodes {
                    id
                    title
                    thumbnailUrl
                }
            }
        }
    }
`;

const GQL_GET_SOURCE_MANGAS = `
    mutation GetSourceMangas($sourceId: LongString!, $type: FetchSourceMangaType!, $page: Int!) {
        fetchSourceManga(input: { source: $sourceId, type: $type, page: $page }) {
            hasNextPage
            mangas {
                id
                title
                thumbnailUrl
            }
        }
    }
`;

const GQL_SEARCH_SOURCE = `
    mutation SearchSource(
        $sourceId: LongString!
        $type: FetchSourceMangaType!
        $query: String
        $page: Int!
    ) {
        fetchSourceManga(input: { source: $sourceId, type: $type, page: $page, query: $query }) {
            hasNextPage
            mangas {
                id
                title
                thumbnailUrl
            }
        }
    }
`;

const GQL_GET_MANGA_FULL = `
    query GetMangaFull($id: Int!) {
        manga(id: $id) {
            id
            title
            lastReadChapter {
                id
                sourceOrder
                chapterNumber
                name
                uploadDate
            }
        }
    }
`;

const GQL_UPDATE_CHAPTER_READ = `
    mutation UpdateChapter($id: Int!) {
        updateChapter(input: { id: $id, patch: { isRead: true } }) {
            chapter {
                id
                isRead
            }
        }
    }
`;

// =================================================================
// Helpers
// =================================================================

function getNumericMetadataField(metadata: Metadata | undefined, key: string): number | undefined {
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
        return undefined;
    }
    const value = metadata[key];
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function getPage(metadata: Metadata | undefined): number {
    const page = getNumericMetadataField(metadata, "page");
    return page !== undefined && page > 0 ? page : 1;
}

function getMetadataSources(metadata: Metadata | undefined): Record<string, boolean> {
    const result: Record<string, boolean> = {};
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) {
        return result;
    }
    const sources = metadata["sources"];
    if (!sources || typeof sources !== "object" || Array.isArray(sources)) {
        return result;
    }
    for (const [key, value] of Object.entries(sources)) {
        if (typeof value === "boolean") {
            result[key] = value;
        }
    }
    return result;
}

function sectionTypeForStyle(style: string | undefined): DiscoverSectionType {
    switch (style) {
        case "singleRowLarge":
            return DiscoverSectionType.prominentCarousel;
        case "featured":
            return DiscoverSectionType.featured;
        case "doubleRow":
        case "singleRowNormal":
        default:
            return DiscoverSectionType.simpleCarousel;
    }
}

function discoverItemType(
    sectionType: DiscoverSectionType
): "featuredCarouselItem" | "prominentCarouselItem" | "simpleCarouselItem" {
    switch (sectionType) {
        case DiscoverSectionType.featured:
            return "featuredCarouselItem";
        case DiscoverSectionType.prominentCarousel:
            return "prominentCarouselItem";
        default:
            return "simpleCarouselItem";
    }
}

function imageUrlFor(
    serverURL: string,
    mangaId: number | string | undefined,
    thumbnailUrl: string | undefined | null
): string {
    if (thumbnailUrl) {
        if (thumbnailUrl.startsWith("http")) {
            return thumbnailUrl;
        }
        return serverURL + thumbnailUrl.replace(/^\//, "");
    }
    if (mangaId !== undefined) {
        return `${serverURL}api/v1/manga/${encodeURIComponent(String(mangaId))}/thumbnail`;
    }
    return "";
}

function contentRatingFor(isNsfw: boolean | undefined | null): ContentRating {
    return isNsfw ? ContentRating.ADULT : ContentRating.EVERYONE;
}

const ADULT_GENRES = new Set(["adult", "hentai", "pornographic", "erotica"]);
const MATURE_GENRES = new Set(["mature", "ecchi", "smut", "gore", "sexual violence"]);

function contentRatingForGenres(genres: string[], isNsfw: boolean | undefined | null): ContentRating {
    const normalized = genres.map((genre) => genre.trim().toLowerCase());
    if (isNsfw || normalized.some((genre) => ADULT_GENRES.has(genre))) {
        return ContentRating.ADULT;
    }
    if (normalized.some((genre) => MATURE_GENRES.has(genre))) {
        return ContentRating.MATURE;
    }
    return ContentRating.EVERYONE;
}

function sourceContentRating(
    serverSources: Record<string, { isNsfw?: boolean }>,
    sourceId: string | number
): ContentRating {
    return contentRatingFor(serverSources[String(sourceId)]?.isNsfw);
}

const SORT_POPULAR = "popular";
const SORT_LATEST = "latest";

interface MangaTileNode {
    id: number | string;
    title: string;
    thumbnailUrl?: string;
}

class EmptyForm extends Form {
    override getSections(): FormSectionElement<unknown>[] {
        return [];
    }
}

// =================================================================
// Extension
// =================================================================

export class TachiDeskExtension implements ExtensionImpl<typeof TachiDeskConfig> {
    private authInterceptor?: AuthInterceptor;
    private rateLimiter?: GraphQLRateLimiter;

    async initialise(): Promise<void> {
        this.authInterceptor = new AuthInterceptor();
        this.authInterceptor.registerInterceptor();

        this.rateLimiter = new GraphQLRateLimiter("tachidesk-rate-limit", {
            numberOfRequests: 4,
            bufferInterval: 1,
            ignoreImages: true,
        });
        this.rateLimiter.registerInterceptor();

        v1Migration();
    }

    async getMangaDetails(mangaId: string): Promise<SourceManga> {
        const result = await graphqlRequest(GQL_GET_MANGA, {
            id: parseInt(mangaId, 10),
        });

        const manga = result?.data?.manga;
        if (!manga) {
            throw new Error(`Manga not found: ${mangaId}`);
        }

        const serverURL = getServerURL();
        const genres: string[] = Array.isArray(manga.genre) ? manga.genre : [];

        const tagGroups: TagSection[] = [
            {
                id: "0",
                title: "genres",
                tags: genres.map((tag) => ({
                    id: encodeURIComponent(tag).replace(
                        /[!~*']/g,
                        (c) => "%" + c.charCodeAt(0).toString(16),
                    ),
                    title: tag,
                })),
            },
        ];

        const mangaInfo: MangaInfo = {
            thumbnailUrl: imageUrlFor(serverURL, mangaId, manga.thumbnailUrl),
            synopsis: manga.description ?? "",
            primaryTitle: manga.title ?? "",
            secondaryTitles: [],
            contentRating: contentRatingForGenres(genres, manga.source?.isNsfw),
            status: manga.status ?? undefined,
            artist: manga.artist ?? undefined,
            author: manga.author ?? undefined,
            tagGroups,
            shareUrl: `${serverURL}manga/${mangaId}`,
        };

        return {
            mangaId,
            mangaInfo,
        };
    }

    async getChapters(sourceManga: SourceManga): Promise<Chapter[]> {
        const mangaIdInt = parseInt(sourceManga.mangaId, 10);

        // Get manga to check lastFetchedAt
        const mangaResult = await graphqlRequest(GQL_GET_MANGA, {
            id: mangaIdInt,
        });
        const manga = mangaResult?.data?.manga;

        // If last fetched more than a day ago, fetch online
        const lastFetched = parseInt(manga?.lastFetchedAt ?? "0", 10);
        if (!Number.isFinite(lastFetched) || lastFetched < Math.floor(Date.now() / 1000) - 86400) {
            try {
                await graphqlRequest(GQL_GET_MANGA_ONLINE_FETCH, {
                    id: mangaIdInt,
                });
                await graphqlRequest(GQL_FETCH_CHAPTERS, {
                    mangaId: mangaIdInt,
                });
            } catch (e) {
                console.log(`Error during online fetch: ${e}`);
            }
        }

        const chaptersResult = await graphqlRequest(GQL_GET_CHAPTERS, {
            mangaId: mangaIdInt,
        });

        const chapters: Chapter[] = [];
        const nodes: any[] = chaptersResult?.data?.chapters?.nodes ?? [];

        for (const chapter of nodes) {
            const uploadDate = parseInt(chapter.uploadDate, 10);
            chapters.push({
                chapterId: String(chapter.sourceOrder),
                sourceManga,
                langCode: "en",
                chapNum: chapter.chapterNumber ?? 0,
                title: chapter.name ?? undefined,
                publishDate: Number.isFinite(uploadDate) ? new Date(uploadDate) : undefined,
                sortingIndex: chapter.sourceOrder,
            });
        }

        return chapters;
    }

    async getChapterDetails(chapter: Chapter): Promise<ChapterDetails> {
        const serverURL = getServerURL();
        const mangaId = chapter.sourceManga.mangaId;
        const chapterId = chapter.chapterId;

        // chapterId here is the sourceOrder. We need to look up the actual chapter id.
        const chapterResult = await graphqlRequest(GQL_GET_CHAPTER, {
            mangaId: parseInt(mangaId, 10),
            sourceOrder: parseInt(chapterId, 10),
        });

        const chapterNode = chapterResult?.data?.chapters?.nodes?.[0];
        if (!chapterNode) {
            throw new Error(`Chapter not found for mangaId=${mangaId}, sourceOrder=${chapterId}`);
        }

        // Trigger page fetch (also gets the page URLs)
        const pagesResult = await graphqlRequest(GQL_FETCH_CHAPTER_PAGES, {
            chapterId: chapterNode.id,
        });

        const pages: string[] = [];
        const fetchedPages: string[] | undefined = pagesResult?.data?.fetchChapterPages?.pages;

        if (fetchedPages && fetchedPages.length > 0) {
            for (const p of fetchedPages) {
                if (p.startsWith("http")) {
                    pages.push(p);
                } else {
                    pages.push(serverURL + p.replace(/^\//, ""));
                }
            }
        } else {
            // Fallback: construct page URLs from pageCount
            const pageCount = Number(chapterNode.pageCount) || 0;
            for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
                pages.push(
                    `${serverURL}api/v1/manga/${mangaId}/chapter/${chapterId}/page/${pageIndex}`
                );
            }
        }

        return {
            id: chapterId,
            mangaId,
            pages,
        };
    }

    async getDiscoverSections(): Promise<DiscoverSection[]> {
        const testResult = await testGraphQL();
        if (testResult instanceof Error) {
            return [
                {
                    id: "unset",
                    title: "Server Error",
                    type: DiscoverSectionType.simpleCarousel,
                },
            ];
        }

        // Refresh sources/categories from the server. Always attempt the refresh,
        // including for the default URL, so stale persisted state gets replaced.
        try {
            const [sources, categories] = await Promise.all([
                fetchServerSources(),
                fetchServerCategories(),
            ]);
            setServerSources(sources);
            setServerCategories(categories);

            // Drop selections that no longer exist on the server so stale entries
            // (previously shown as "OLD ENTRY OR ERROR") disappear from both the
            // homepage and the settings list. Only prune against non-empty maps so
            // an unexpectedly empty response never wipes the user's selections.
            // Legacy builds stored category ids JSON-stringified (e.g. "\"1\""), so
            // normalize those to the plain id when the underlying entry exists.
            const normalizeSelection = (selectedIds: string[], validIds: Set<string>) => {
                const normalized: string[] = [];
                for (const id of selectedIds) {
                    const raw = String(id);
                    const candidate = validIds.has(raw)
                        ? raw
                        : validIds.has(raw.replace(/^"|"$/g, ""))
                          ? raw.replace(/^"|"$/g, "")
                          : undefined;
                    if (candidate !== undefined && !normalized.includes(candidate)) {
                        normalized.push(candidate);
                    }
                }
                return normalized;
            };

            if (Object.keys(sources).length > 0) {
                const selectedSources = getSelectedSources();
                const normalized = normalizeSelection(selectedSources, new Set(Object.keys(sources)));
                if (normalized.join("\u0000") !== selectedSources.join("\u0000")) {
                    setSelectedSources(normalized);
                }
            }

            if (Object.keys(categories).length > 0) {
                const selectedCategories = getSelectedCategories();
                const normalized = normalizeSelection(
                    selectedCategories,
                    new Set(Object.keys(categories))
                );
                if (normalized.join("\u0000") !== selectedCategories.join("\u0000")) {
                    setSelectedCategories(normalized);
                }
            }
        } catch (e) {
            console.log(`Failed to refresh server data: ${e}`);
        }

        const serverSources = getServerSources();
        const serverCategories = getServerCategories();

        const updatedRowState = getUpdatedRowState();
        const categoryRowState = getCategoryRowState();
        const sourceRowState = getSourceRowState();
        const updatedRowStyle = getUpdatedRowStyle()[0];
        const categoryRowStyle = getCategoryRowStyle()[0];
        const sourceRowStyle = getSourceRowStyle()[0];

        const sections: DiscoverSection[] = [];

        if (updatedRowState) {
            sections.push({
                id: "updated",
                title: "Recently Updated",
                type: sectionTypeForStyle(updatedRowStyle),
            });
        }

        if (categoryRowState) {
            const selectedCategories = getSelectedCategories();
            const selectedCategoryEntries: {
                key: string;
                category: { name: string; order?: number };
            }[] = [];

            for (const key of Object.keys(serverCategories)) {
                if (!selectedCategories.includes(key)) {
                    continue;
                }
                const category = serverCategories[key];
                if (!category || typeof category.name !== "string") {
                    continue;
                }
                selectedCategoryEntries.push({ key, category });
            }

            selectedCategoryEntries.sort(
                (a, b) => (a.category.order ?? 0) - (b.category.order ?? 0)
            );

            for (const { key, category } of selectedCategoryEntries) {
                sections.push({
                    id: "category-" + key,
                    title: category.name,
                    type: sectionTypeForStyle(categoryRowStyle),
                });
            }
        }

        if (sourceRowState) {
            const selectedSources = getSelectedSources();

            for (const sourceId of selectedSources) {
                // Resolve by map key first, then by source id. Skip stale selections
                // (e.g. migrated from an older server or an uninstalled extension)
                // instead of showing "OLD ENTRY OR ERROR".
                const source =
                    serverSources[String(sourceId)] ??
                    Object.values(serverSources).find(
                        (candidate) => String(candidate.id) === String(sourceId)
                    );
                if (!source) {
                    continue;
                }

                const sourceName = source.displayName || source.name || String(sourceId);

                sections.push({
                    id: "popular-" + sourceId,
                    title: sourceName + " (Popular)",
                    type: sectionTypeForStyle(sourceRowStyle),
                });

                if (source.supportsLatest) {
                    sections.push({
                        id: "latest-" + sourceId,
                        title: sourceName + " (Latest)",
                        type: sectionTypeForStyle(sourceRowStyle),
                    });
                }
            }
        }

        return sections;
    }

    async getDiscoverSectionItems(
        section: DiscoverSection,
        metadata?: Metadata
    ): Promise<PagedResults<DiscoverSectionItem>> {
        const serverURL = getServerURL();
        const sectionId = section.id;

        if (sectionId === "unset") {
            return {
                items: [
                    {
                        type: "simpleCarouselItem",
                        title: "Server",
                        subtitle: "Unavailable",
                        mangaId: "placeholder-id",
                        imageUrl: "",
                        contentRating: ContentRating.EVERYONE,
                    },
                ],
            };
        }

        const page = getPage(metadata);
        const items: DiscoverSectionItem[] = [];
        let mangas: MangaTileNode[] = [];
        let hasNextPage = false;
        let contentRating = ContentRating.EVERYONE;

        if (sectionId === "updated") {
            const mangaPerRow = getMangaPerRow();
            const pageSize = mangaPerRow > 0 ? mangaPerRow : DEFAULT_MANGA_PER_ROW;
            const offset = (page - 1) * pageSize;
            const res = await graphqlRequest(GQL_GET_RECENT_CHAPTERS, {
                offset,
                first: pageSize,
            });
            const nodes: any[] = res?.data?.chapters?.nodes ?? [];
            mangas = nodes.map((node: any) => node.manga).filter(Boolean);
            hasNextPage = !!res?.data?.chapters?.pageInfo?.hasNextPage;
        } else if (sectionId.startsWith("category-")) {
            const categoryId = sectionId.slice("category-".length);
            const res = await graphqlRequest(GQL_GET_CATEGORY_MANGAS, {
                categoryId: parseInt(categoryId, 10),
            });
            mangas = res?.data?.category?.mangas?.nodes ?? [];
            hasNextPage = false;
        } else if (sectionId.startsWith("popular-") || sectionId.startsWith("latest-")) {
            const isLatest = sectionId.startsWith("latest-");
            const sourceId = sectionId.slice(isLatest ? "latest-".length : "popular-".length);
            const res = await graphqlRequest(GQL_GET_SOURCE_MANGAS, {
                sourceId,
                type: isLatest ? "LATEST" : "POPULAR",
                page,
            });
            mangas = res?.data?.fetchSourceManga?.mangas ?? [];
            hasNextPage = !!res?.data?.fetchSourceManga?.hasNextPage;
            contentRating = sourceContentRating(getServerSources(), sourceId);
        } else {
            return EndOfPageResults;
        }

        const itemType = discoverItemType(section.type);
        const seen = new Set<string>();

        for (const manga of mangas) {
            const idStr = String(manga.id);
            if (seen.has(idStr)) {
                continue;
            }
            seen.add(idStr);

            const imageUrl = imageUrlFor(serverURL, manga.id, manga.thumbnailUrl);

            if (itemType === "featuredCarouselItem") {
                items.push({
                    type: "featuredCarouselItem",
                    mangaId: idStr,
                    imageUrl,
                    title: manga.title,
                    contentRating,
                });
            } else if (itemType === "prominentCarouselItem") {
                items.push({
                    type: "prominentCarouselItem",
                    mangaId: idStr,
                    imageUrl,
                    title: manga.title,
                    contentRating,
                });
            } else {
                items.push({
                    type: "simpleCarouselItem",
                    mangaId: idStr,
                    imageUrl,
                    title: manga.title,
                    contentRating,
                });
            }
        }

        return {
            items,
            metadata: hasNextPage ? { page: page + 1 } : undefined,
        };
    }

    async getSortingOptions(_query: SearchQuery<Metadata>): Promise<SortingOption[]> {
        return [
            { id: SORT_POPULAR, label: "Popular" },
            { id: SORT_LATEST, label: "Latest" },
        ];
    }

    async getSearchResults(
        query: SearchQuery<Metadata>,
        metadata: Metadata | undefined,
        sortingOption: SortingOption | undefined
    ): Promise<PagedResults<SearchResultItem>> {
        const serverSources = getServerSources();
        const selectedSources = getSelectedSources();
        const metaSources = getMetadataSources(metadata);
        const page = getPage(metadata);
        const serverURL = getServerURL();

        const searchTerm = query.title && query.title !== "" ? query.title : null;

        const items: SearchResultItem[] = [];
        for (const source of selectedSources) {
            if (!serverSources[String(source)]) {
                continue;
            }
            if (page !== 1) {
                if (!metaSources[source]) {
                    continue;
                }
            }

            try {
                let type = "SEARCH";
                if (searchTerm === null) {
                    if (sortingOption?.id === SORT_POPULAR) {
                        type = "POPULAR";
                    } else if (sortingOption?.id === SORT_LATEST) {
                        if (!serverSources[String(source)]?.supportsLatest) {
                            continue;
                        }
                        type = "LATEST";
                    }
                }

                const result = await graphqlRequest(GQL_SEARCH_SOURCE, {
                    sourceId: source,
                    type,
                    query: searchTerm,
                    page,
                });

                const fetchResult = result?.data?.fetchSourceManga;
                if (!fetchResult) {
                    continue;
                }

                const mangas: MangaTileNode[] = fetchResult.mangas ?? [];
                for (const manga of mangas) {
                    items.push({
                        mangaId: String(manga.id),
                        title: manga.title,
                        imageUrl: imageUrlFor(serverURL, manga.id, manga.thumbnailUrl),
                        subtitle: getSourceNameFromId(serverSources, source),
                        contentRating: sourceContentRating(serverSources, source),
                    });
                }
                metaSources[source] = !!fetchResult.hasNextPage;
            } catch (e) {
                console.log(`Search error for source ${source}: ${e}`);
                continue;
            }
        }

        return {
            items,
            metadata: items.length !== 0 ? { page: page + 1, sources: metaSources } : undefined,
        };
    }

    async getManagedCollections(): Promise<ManagedCollection[]> {
        const result = await graphqlRequest(GQL_GET_CATEGORIES, {});
        const nodes: { id: number; name: string }[] = result?.data?.categories?.nodes ?? [];
        return nodes.map((node) => ({ id: String(node.id), title: node.name }));
    }

    async getManagedCollectionItems(
        collections: ManagedCollection[]
    ): Promise<ManagedCollectionItems[]> {
        const serverURL = getServerURL();
        const results: ManagedCollectionItems[] = [];

        for (const collection of collections) {
            const res = await graphqlRequest(GQL_GET_CATEGORY_MANGAS, {
                categoryId: parseInt(collection.id, 10),
            });
            const nodes: MangaTileNode[] = res?.data?.category?.mangas?.nodes ?? [];
            results.push({
                collectionId: collection.id,
                items: nodes.map((node) => ({
                    mangaId: String(node.id),
                    mangaInfo: {
                        thumbnailUrl: imageUrlFor(serverURL, node.id, node.thumbnailUrl),
                        synopsis: "",
                        primaryTitle: node.title ?? "",
                        secondaryTitles: [],
                        contentRating: ContentRating.EVERYONE,
                    },
                })),
            });
        }

        return results;
    }

    async applyManagedCollectionChanges(
        changes: ManagedCollectionChange[]
    ): Promise<ManagedCollectionChangeFailure[]> {
        const failures: ManagedCollectionChangeFailure[] = [];
        const realCategoryIds = (...collections: (ManagedCollection | undefined)[]): number[] =>
            collections
                .filter((c): c is ManagedCollection => c !== undefined)
                .map((c) => parseInt(c.id, 10))
                .filter((id) => Number.isFinite(id) && id !== 0);

        for (const change of changes) {
            try {
                const id = parseInt(change.sourceManga.mangaId, 10);
                const to = change.type === "remove" ? undefined : change.to;
                const from = change.type === "add" ? undefined : change.from;

                if (to) {
                    await graphqlRequest(GQL_SET_MANGA_IN_LIBRARY, { id });
                }
                await graphqlRequest(GQL_UPDATE_MANGA_CATEGORIES, {
                    id,
                    add: realCategoryIds(to),
                    remove: realCategoryIds(from),
                });
            } catch (e) {
                failures.push({ changeId: change.id, reason: String(e) });
            }
        }

        return failures;
    }

    async getSettingsForm(): Promise<Form> {
        return new SettingsForm();
    }

    async getMangaProgress(sourceManga: SourceManga): Promise<MangaProgress | undefined> {
        const mangaId = sourceManga.mangaId;
        console.log(`getting manga progress for ${mangaId}`);
        const result = await graphqlRequest(GQL_GET_MANGA_FULL, {
            id: parseInt(mangaId, 10),
        });
        const manga = result?.data?.manga;

        if (!manga?.lastReadChapter) {
            return undefined;
        }

        const lastRead = manga.lastReadChapter;
        const uploadDate = parseInt(lastRead.uploadDate, 10);
        const lastReadChapter: Chapter = {
            chapterId: String(lastRead.sourceOrder ?? 0),
            sourceManga,
            langCode: "en",
            chapNum: lastRead.chapterNumber ?? 0,
            title: lastRead.name ?? undefined,
            publishDate: Number.isFinite(uploadDate) ? new Date(uploadDate) : undefined,
            sortingIndex: lastRead.sourceOrder ?? undefined,
        };

        return {
            sourceManga,
            lastReadChapter,
        };
    }

    async getMangaProgressManagementForm(_sourceManga: SourceManga): Promise<Form> {
        return new EmptyForm();
    }

    async processChapterReadActionQueue(
        actions: TrackedMangaChapterReadAction[]
    ): Promise<ChapterReadActionQueueProcessingResult> {
        const successfulItems: string[] = [];
        const failedItems: string[] = [];

        for (const action of actions) {
            try {
                const mangaId = parseInt(
                    action.sourceManga?.mangaId ?? action.chapterMangaId,
                    10
                );
                const sourceOrder = parseInt(
                    action.readChapter?.chapterId ?? action.chapterId ?? action.chapterSourceId,
                    10
                );

                if (!Number.isFinite(mangaId) || !Number.isFinite(sourceOrder)) {
                    throw new Error(
                        `Invalid manga/chapter id for action ${action.id}: mangaId=${action.sourceManga?.mangaId}, chapterId=${action.readChapter?.chapterId ?? action.chapterId}`
                    );
                }

                console.log(
                    `marking mangaId ${mangaId} with sourceOrder ${sourceOrder} as read`
                );

                // sourceOrder resolves to actual chapter id
                const chapterResult = await graphqlRequest(GQL_GET_CHAPTER, {
                    mangaId,
                    sourceOrder,
                });

                const chapterNode = chapterResult?.data?.chapters?.nodes?.[0];
                if (!chapterNode) {
                    throw new Error(
                        `Chapter not found for manga ${mangaId} order ${sourceOrder}`
                    );
                }

                await graphqlRequest(GQL_UPDATE_CHAPTER_READ, {
                    id: chapterNode.id,
                });

                successfulItems.push(action.id);
            } catch (error) {
                console.log(`Error in processChapterReadActionQueue: ${error}`);
                failedItems.push(action.id);
            }
        }

        return {
            successfulItems,
            failedItems,
        };
    }
}

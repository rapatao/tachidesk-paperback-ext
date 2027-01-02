import {
    BasicRateLimiter,
    PaperbackInterceptor,
    type Request,
    type Response,
} from "@paperback/types"

// StateManager Keys
export const SERVER_URL_KEY = "serverURL";
export const SERVER_API_KEY = "serverAPI";
export const SERVER_GRAPHQL_KEY = "serverGraphQL";
export const AUTH_STATE_KEY = "AuthState";
export const AUTH_STRING_KEY = "AuthString";
export const USERNAME_KEY = "serverUsername";
export const PASSWORD_KEY = "serverPassword";

export const SERVER_CATEGORIES_KEY = "serverCategories";
export const SELECTED_CATEGORIES_KEY = "selectedCategories";

export const SERVER_SOURCES_KEY = "serverSources";
export const SELECTED_SOURCES_KEY = "selectedSources";

export const SELECTED_LANGUAGES_KEY = "selectedLanguages"

export const MANGA_PER_ROW_KEY = "mangaPerRow"
export const UPDATED_ROW_STATE_KEY = "updatedRowState"
export const CATEGORY_ROW_STATE_KEY = "categoryRowState"
export const SOURCE_ROW_STATE_KEY = "sourceRowState"
export const UPDATED_ROW_STYLE_KEY = "updatedRowStyle"
export const CATEGORY_ROW_STYLE_KEY = "categoryRowStyle"
export const SOURCE_ROW_STYLE_KEY = "sourceRowStyle"

// Defaults
export const DEFAULT_SERVER_URL = "http://127.0.0.1:4567/";
export const DEFAULT_API_ENDPOINT = "api/v1/";
export const DEFAULT_GRAPHQL_ENDPOINT = "api/graphql";
export const DEFAULT_SERVER_API = DEFAULT_SERVER_URL + DEFAULT_API_ENDPOINT;
export const DEFAULT_SERVER_GRAPHQL = DEFAULT_SERVER_URL + DEFAULT_GRAPHQL_ENDPOINT;
export const DEFAULT_AUTH_STATE = false;
export const DEFAULT_AUTH_STRING = "";
export const DEFAULT_USERNAME = "";
export const DEFAULT_PASSWORD = "";

export const DEFAULT_SERVER_CATEGORY: tachiCategory = {
    id: 0,
    order: 0,
    name: "Default",
    default: true,
    size: 0,
    includeInUpdate: "EXCLUDE",
    meta: {
        "additionalProp1": "string",
        "additionalProp2": "string",
        "additionalProp3": "string"
    }
}
export const DEFAULT_SERVER_CATEGORIES: Record<string, tachiCategory> = { "0": DEFAULT_SERVER_CATEGORY };
export const DEFAULT_SELECTED_CATEGORIES = ["0"];

export const DEFAULT_SERVER_SOURCE: tachiSources = {
    id: "0",
    name: "Local source",
    lang: "localsourcelang",
    iconUrl: "/api/v1/extension/icon/localSource",
    supportsLatest: true,
    isConfigurable: false,
    isNsfw: false,
    displayName: "Local source"
}
export const DEFAULT_SERVER_SOURCES: Record<string, tachiSources> = {
    "0": DEFAULT_SERVER_SOURCE
}
export const DEFAULT_SELECTED_SOURCES = ["0"]

export const DEFAULT_SELECTED_LANGUAGES = ["localsourcelang", "en"]

export const DEFAULT_MANGA_PER_ROW = 10;
export const DEFAULT_UPDATED_ROW_STATE = true
export const DEFAULT_CATEGORY_ROW_STATE = true
export const DEFAULT_SOURCE_ROW_STATE = true
export const DEFAULT_UPDATED_ROW_STYLE = ["singleRowNormal"]
export const DEFAULT_CATEGORY_ROW_STYLE = ["singleRowNormal"]
export const DEFAULT_SOURCE_ROW_STYLE = ["singleRowNormal"]

export const rowStyles = ["singleRowNormal", "singleRowLarge", "featured", "doubleRow"]
export const languages: Record<string, string> = {
    'ar': 'اَلْعَرَبِيَّةُ',
    'bg': 'български',
    'bn': 'বাংলা',
    'ca': 'Català',
    'cs': 'Čeština',
    'da': 'Dansk',
    'de': 'Deutsch',
    'en': 'English',
    'es': 'Español',
    'es-419': 'Español (Latinoamérica)',
    'fa': 'فارسی',
    'fi': 'Suomi',
    'fr': 'Français',
    'he': 'עִבְרִית',
    'hi': 'हिन्दी',
    'hu': 'Magyar',
    'id': 'Indonesia',
    'it': 'Italiano',
    'ja': '日本語',
    'ko': '한국어',
    'lt': 'Lietuvių',
    'mn': 'монгол',
    'ms': 'Melayu',
    'my': 'မြန်မာဘာသာ',
    'nl': 'Nederlands',
    'no': 'Norsk',
    'pl': 'Polski',
    'pt': 'Português',
    'pt-BR': 'Português (Brasil)',
    'ro': 'Română',
    'ru': 'Pусский',
    'sr': 'Cрпски',
    'sv': 'Svenska',
    'th': 'ไทย',
    'tl': 'Filipino',
    'tr': 'Türkçe',
    'uk': 'Yкраї́нська',
    'vi': 'Tiếng Việt',
    'zh-Hans': '中文 (简化字)',
    'zh-Hant': '中文 (繁體字)',
}

// ! Query Interfaces Start
export interface tachiCategory {
    id: number,
    order: number,
    name: string,
    default: boolean,
    size: number,
    includeInUpdate: string,
    meta: any
}

export interface tachiSources {
    "id": string,
    "name": string,
    "lang": string,
    "iconUrl": string,
    "supportsLatest": boolean,
    "isConfigurable": boolean,
    "isNsfw": boolean,
    "displayName": string
}
// ! Query Interfaces End

// ! Reset Settings Begin
export function resetSettings() {
    Application.setState(DEFAULT_SERVER_URL, SERVER_URL_KEY)
    Application.setState(DEFAULT_SERVER_API, SERVER_API_KEY)
    Application.setState(DEFAULT_SERVER_GRAPHQL, SERVER_GRAPHQL_KEY)
    Application.setState(DEFAULT_AUTH_STATE, AUTH_STATE_KEY)
    Application.setSecureState(DEFAULT_AUTH_STRING, AUTH_STRING_KEY)
    Application.setState(DEFAULT_USERNAME, USERNAME_KEY)
    Application.setSecureState(DEFAULT_PASSWORD, PASSWORD_KEY)
    Application.setState(DEFAULT_SERVER_CATEGORIES, SERVER_CATEGORIES_KEY)
    Application.setState(DEFAULT_SELECTED_CATEGORIES, SELECTED_CATEGORIES_KEY)
    Application.setState(DEFAULT_SERVER_SOURCES, SERVER_SOURCES_KEY)
    Application.setState(DEFAULT_SELECTED_SOURCES, SELECTED_SOURCES_KEY)
    Application.setState(DEFAULT_MANGA_PER_ROW, MANGA_PER_ROW_KEY)
    Application.setState(DEFAULT_UPDATED_ROW_STATE, UPDATED_ROW_STATE_KEY)
    Application.setState(DEFAULT_CATEGORY_ROW_STATE, CATEGORY_ROW_STATE_KEY)
    Application.setState(DEFAULT_SOURCE_ROW_STATE, SOURCE_ROW_STATE_KEY)
    Application.setState(DEFAULT_UPDATED_ROW_STYLE, UPDATED_ROW_STYLE_KEY)
    Application.setState(DEFAULT_CATEGORY_ROW_STYLE, CATEGORY_ROW_STYLE_KEY)
    Application.setState(DEFAULT_SOURCE_ROW_STYLE, SOURCE_ROW_STYLE_KEY)
    Application.setState(DEFAULT_SELECTED_LANGUAGES, SELECTED_LANGUAGES_KEY)
}
// ! Reset Settings End

// ! Server URL start
export function setServerURL(url: string, typed = false) {
    if (!typed) {
        url = url == "" ? DEFAULT_SERVER_URL : url
        url = url.slice(-1) === '/' ? url : url + "/"
    } else {
        // Even while typing, normalize trailing slash for the graphql/api keys
        const normalized = url.slice(-1) === '/' ? url : url + "/"
        Application.setState(normalized + DEFAULT_API_ENDPOINT, SERVER_API_KEY)
        Application.setState(normalized + DEFAULT_GRAPHQL_ENDPOINT, SERVER_GRAPHQL_KEY)
        Application.setState(url, SERVER_URL_KEY)
        return
    }
    Application.setState(url, SERVER_URL_KEY)
    Application.setState(url + DEFAULT_API_ENDPOINT, SERVER_API_KEY)
    Application.setState(url + DEFAULT_GRAPHQL_ENDPOINT, SERVER_GRAPHQL_KEY)
}

export function getServerURL(): string {
    const url = (Application.getState(SERVER_URL_KEY) as string | undefined) ?? DEFAULT_SERVER_URL
    if (url === "") {
        return DEFAULT_SERVER_URL
    }
    return url.slice(-1) === "/" ? url : url + "/"
}

export function getServerGraphQL(): string {
    return (Application.getState(SERVER_GRAPHQL_KEY) as string | undefined)
        ?? (getServerURL() + DEFAULT_GRAPHQL_ENDPOINT)
}
// ! Server URL End

// ! Authentication start
export function setAuthState(state: boolean) {
    Application.setState(state, AUTH_STATE_KEY)
}

export function getAuthState(): boolean {
    return (Application.getState(AUTH_STATE_KEY) as boolean | undefined) ?? DEFAULT_AUTH_STATE
}

function setAuthString() {
    const username = getUsername();
    const password = getPassword();

    const authString = 'Basic ' + (Application.base64Encode(username + ':' + password) as string);
    Application.setSecureState(authString, AUTH_STRING_KEY);
}

export function getAuthString(): string {
    return (Application.getSecureState(AUTH_STRING_KEY) as string | undefined) ?? DEFAULT_AUTH_STRING;
}

export function setUsername(username: string) {
    Application.setState(username, USERNAME_KEY);
    setAuthString()
}

export function getUsername(): string {
    return (Application.getState(USERNAME_KEY) as string | undefined) ?? DEFAULT_USERNAME;
}

export function setPassword(password: string) {
    Application.setSecureState(password, PASSWORD_KEY);
    setAuthString();
}

export function getPassword(): string {
    return (Application.getSecureState(PASSWORD_KEY) as string | undefined) ?? DEFAULT_PASSWORD;
}

export class AuthInterceptor extends PaperbackInterceptor {
    constructor() {
        super("tachidesk-auth")
    }

    override async interceptRequest(request: Request): Promise<Request> {
        const base = getServerURL()
        const bareBase = base.slice(0, -1)
        // Library entries saved by older builds hold URLs missing the slash after the host.
        if (request.url.startsWith(bareBase + "api/")) {
            request.url = base + request.url.slice(bareBase.length)
        }

        if (getAuthState()) {
            request.headers = {
                ...request.headers,
                authorization: getAuthString()
            }
        }

        return request
    }

    override async interceptResponse(_request: Request, _response: Response, data: ArrayBuffer): Promise<ArrayBuffer> {
        return data
    }
}
// ! Authentication End

// ! Rate Limiting
// BasicRateLimiter's `ignoreImages` only matches URLs ending in a well-known
// image extension. Suwayomi serves thumbnails/pages from extensionless API
// paths (e.g. `/api/v1/manga/1/thumbnail`), so those requests would be throttled
// with the GraphQL calls and previews would fail to load. Only throttle the
// GraphQL endpoint instead.
export class GraphQLRateLimiter extends BasicRateLimiter {
    override async interceptRequest(request: Request): Promise<Request> {
        if (!request.url.includes(DEFAULT_GRAPHQL_ENDPOINT)) {
            return request
        }

        return super.interceptRequest(request)
    }
}
// ! Rate Limiting End

// ! GraphQL Requests
export async function graphqlRequest(
    query: string,
    variables: Record<string, unknown> = {}
): Promise<any> {
    const endpoint = getServerGraphQL();

    const request: Request = {
        url: endpoint,
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({ query, variables })
    };

    let response: Response;
    let data: ArrayBuffer;
    try {
        [response, data] = await Application.scheduleRequest(request);
    } catch {
        throw new Error(`Failed to reach GraphQL endpoint: ${endpoint}`);
    }

    if (response.status === 401) {
        throw new Error("Unauthorized: check username/password.");
    }

    const body = Application.arrayBufferToUTF8String(data);

    if (response.status < 200 || response.status >= 300) {
        throw new Error(`GraphQL HTTP error ${response.status}: ${body}`);
    }

    let json: any;
    try {
        json = JSON.parse(body);
    } catch {
        throw new Error(`GraphQL response was not valid JSON: ${body}`);
    }

    if (json.errors) {
        throw new Error(`GraphQL error: ${JSON.stringify(json.errors)}`);
    }

    return json;
}

export async function testGraphQL(): Promise<any | Error> {
    try {
        const result = await graphqlRequest(`
            query TestConnection {
                aboutServer {
                    name
                    version
                }
            }
        `);
        return result.data;
    } catch (e) {
        return e instanceof Error ? e : new Error(String(e));
    }
}
// ! Requests End

// ! Categories Start
const GQL_LIST_CATEGORIES = `
    query ListCategories {
        categories(orderBy: ORDER) {
            nodes {
                id
                order
                name
                default
                meta {
                    key
                    value
                }
            }
        }
    }
`;

export async function fetchServerCategories(): Promise<Record<string, tachiCategory>> {
    const categories: Record<string, tachiCategory> = {};

    try {
        const result = await graphqlRequest(GQL_LIST_CATEGORIES);
        const nodes = result?.data?.categories?.nodes ?? [];

        nodes.forEach((node: any) => {
            // Reduce meta array back to a record (best-effort)
            let meta: any = {};
            if (Array.isArray(node.meta)) {
                for (const m of node.meta) {
                    meta[m.key] = m.value;
                }
            }

            const category: tachiCategory = {
                id: node.id,
                order: node.order ?? 0,
                name: node.name,
                default: !!node.default,
                size: 0,
                includeInUpdate: "EXCLUDE",
                meta
            }
            categories[String(category.id)] = category;
        });
    } catch (error) {
        throw new Error(`Failed to fetch categories: ${error}`);
    }

    return categories;
}

export function setServerCategories(categories: Record<string, tachiCategory>) {
    Application.setState(categories, SERVER_CATEGORIES_KEY)
}

export function getServerCategories(): Record<string, tachiCategory> {
    return (Application.getState(SERVER_CATEGORIES_KEY) as Record<string, tachiCategory> | undefined) ?? DEFAULT_SERVER_CATEGORIES
}

export function setSelectedCategories(selectedCategories: string[]) {
    Application.setState(selectedCategories, SELECTED_CATEGORIES_KEY)
}

export function getSelectedCategories(): string[] {
    return (Application.getState(SELECTED_CATEGORIES_KEY) as string[] | undefined) ?? DEFAULT_SELECTED_CATEGORIES;
}

export function getCategoriesIds(categories: Record<string, tachiCategory>) {
    let categoryIds: string[] = [];
    Object.values(categories).forEach(category => {
        categoryIds.push(String(category.id))
    })

    return categoryIds
}

export function findCategoryFromId(categories: Record<string, tachiCategory>, id: string): tachiCategory | undefined {
    const direct = categories[String(id)];
    if (direct) {
        return direct;
    }
    return Object.values(categories).find(category => String(category.id) === String(id));
}

export function getCategoryFromId(categories: Record<string, tachiCategory>, id: string): tachiCategory {
    return findCategoryFromId(categories, id) ?? DEFAULT_SERVER_CATEGORY
}

export function getCategoryNameFromId(categories: Record<string, tachiCategory>, id: string) {
    return findCategoryFromId(categories, id)?.name ?? "OLD ENTRY OR ERROR"
}
// ! Categories End

// ! Sources Start
const GQL_LIST_SOURCES = `
    query ListSources {
        sources {
            nodes {
                id
                name
                lang
                iconUrl
                supportsLatest
                isConfigurable
                isNsfw
                displayName
            }
        }
    }
`;

export async function fetchServerSources(): Promise<Record<string, tachiSources>> {
    const sources: Record<string, tachiSources> = {};

    try {
        const result = await graphqlRequest(GQL_LIST_SOURCES);
        const nodes = result?.data?.sources?.nodes ?? [];

        nodes.forEach((node: any) => {
            const source: tachiSources = {
                id: String(node.id),
                name: node.name ?? "",
                lang: node.lang ?? "",
                iconUrl: node.iconUrl ?? "",
                supportsLatest: !!node.supportsLatest,
                isConfigurable: !!node.isConfigurable,
                isNsfw: !!node.isNsfw,
                displayName: node.displayName ?? node.name ?? ""
            };
            sources[source.id] = source;
        });
    } catch (error) {
        throw new Error(`Failed to fetch sources: ${error}`);
    }

    return sources;
}

export function setServerSources(sources: Record<string, tachiSources>) {
    Application.setState(sources, SERVER_SOURCES_KEY);
}

export function getServerSources(): Record<string, tachiSources> {
    return (Application.getState(SERVER_SOURCES_KEY) as Record<string, tachiSources> | undefined) ?? DEFAULT_SERVER_SOURCES
}

export function setSelectedSources(selectedSources: string[]) {
    Application.setState(selectedSources, SELECTED_SOURCES_KEY)
}

export function getSelectedSources(): string[] {
    return (Application.getState(SELECTED_SOURCES_KEY) as string[] | undefined) ?? DEFAULT_SELECTED_SOURCES
}

export function getSourcesIds(sources: Record<string, tachiSources>) {
    let sourceIds: string[] = [];
    Object.values(sources).forEach(source => {
        sourceIds.push(source.id)
    })

    return sourceIds
}

export function getSourceFromId(sources: Record<string, tachiSources>, id: string): tachiSources {
    const direct = sources[String(id)];
    if (direct) {
        return direct;
    }
    return Object.values(sources).find(source => String(source.id) === String(id)) ?? DEFAULT_SERVER_SOURCE
}

export function getSourceNameFromId(sources: Record<string, tachiSources>, id: string) {
    const direct = sources[String(id)];
    const source = direct ?? Object.values(sources).find(source => String(source.id) === String(id));
    if (!source) {
        return "OLD ENTRY OR ERROR"
    }
    return source.displayName || source.name || "OLD ENTRY OR ERROR"
}
// ! Sources End

// ! Homepage Settings Start
export function styleResolver(style: string): string {
    switch (style) {
        case "singleRowNormal":
            return "Normal Single Row"
        case "singleRowLarge":
            return "Large Single Row"
        case "featured":
            return "Featured"
        case "doubleRow":
            return "Double Row"
        default:
            return ""
    }
}

export function setMangaPerRow(rowNumber: number) {
    Application.setState(rowNumber, MANGA_PER_ROW_KEY)
}

export function getMangaPerRow(): number {
    return (Application.getState(MANGA_PER_ROW_KEY) as number | undefined) ?? DEFAULT_MANGA_PER_ROW;
}

export function setUpdatedRowState(state: boolean) {
    Application.setState(state, UPDATED_ROW_STATE_KEY)
}

export function getUpdatedRowState(): boolean {
    return (Application.getState(UPDATED_ROW_STATE_KEY) as boolean | undefined) ?? DEFAULT_UPDATED_ROW_STATE;
}

export function setCategoryRowState(state: boolean) {
    Application.setState(state, CATEGORY_ROW_STATE_KEY)
}

export function getCategoryRowState(): boolean {
    return (Application.getState(CATEGORY_ROW_STATE_KEY) as boolean | undefined) ?? DEFAULT_CATEGORY_ROW_STATE;
}

export function setSourceRowState(state: boolean) {
    Application.setState(state, SOURCE_ROW_STATE_KEY)
}

export function getSourceRowState(): boolean {
    return (Application.getState(SOURCE_ROW_STATE_KEY) as boolean | undefined) ?? DEFAULT_SOURCE_ROW_STATE;
}

export function setUpdatedRowStyle(style: string[]) {
    Application.setState(style, UPDATED_ROW_STYLE_KEY)
}

export function getUpdatedRowStyle(): string[] {
    return (Application.getState(UPDATED_ROW_STYLE_KEY) as string[] | undefined) ?? DEFAULT_UPDATED_ROW_STYLE;
}

export function setCategoryRowStyle(style: string[]) {
    Application.setState(style, CATEGORY_ROW_STYLE_KEY)
}

export function getCategoryRowStyle(): string[] {
    return (Application.getState(CATEGORY_ROW_STYLE_KEY) as string[] | undefined) ?? DEFAULT_CATEGORY_ROW_STYLE;
}

export function setSourceRowStyle(style: string[]) {
    Application.setState(style, SOURCE_ROW_STYLE_KEY)
}

export function getSourceRowStyle(): string[] {
    return (Application.getState(SOURCE_ROW_STYLE_KEY) as string[] | undefined) ?? DEFAULT_SOURCE_ROW_STYLE;
}
// ! Homepage Settings End

// ! Languages Settings Start
export function getServerLanguages() {
    const serverSources = getServerSources()
    const serverLanguages = Object.values(serverSources).map((source) => source.lang)
    const languages = getLanguageCodes()

    let missedLanguages = []

    for (const language of serverLanguages) {
        if (!(languages.includes(language))) {
            missedLanguages.push(language)
        }
    }

    return missedLanguages
}

export function getLanguageCodes() {
    return Object.keys(languages)
}

export function getLanguageName(languageCode: string): string {
    return languages[languageCode] ?? languageCode
}

export function setSelectedLanguages(languages: string[]) {
    Application.setState(languages, SELECTED_LANGUAGES_KEY)
}

export function getSelectedLanguages(): string[] {
    return (Application.getState(SELECTED_LANGUAGES_KEY) as string[] | undefined) ?? DEFAULT_SELECTED_LANGUAGES
}
// ! Languages settings end

export function v1Migration() {
    const serverAddress = Application.getState("server_address")
    const selectedCategories = Application.getState("selected_category") as string[] | undefined
    const selectedSources = Application.getState("selected_sources") as string[] | undefined

    if (serverAddress) {
        setServerURL(serverAddress as string)
        Application.setState(undefined, "server_address")
    }
    if (selectedCategories) {
        Application.setState(undefined, "selected_category")
        setSelectedCategories(selectedCategories)
    }
    if (selectedSources) {
        Application.setState(undefined, "selected_sources")
        setSelectedSources(selectedSources)
    }
}

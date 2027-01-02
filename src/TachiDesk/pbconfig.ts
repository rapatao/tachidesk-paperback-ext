import {
    ContentRating,
    type ExtensionInfo,
    SourceIntents,
} from "@paperback/types";

export default {
    version: "4.1.0",
    name: "Tachidesk",
    icon: "icon.png",
    developers: [
        {
            name: "ofelizestevez",
        },
        {
            name: "Alles",
        },
    ],
    description:
        "Paperback extension which aims to bridge all of Tachidesks features and the Paperback App. (GraphQL)",
    contentRating: ContentRating.EVERYONE,
    badges: [
        {
            label: "Self-hosted",
            backgroundColor: "#000000",
            textColor: "#ffffff",
        },
    ],
    capabilities: [
        SourceIntents.CHAPTER_PROVIDING,
        SourceIntents.SEARCH_RESULT_PROVIDING,
        SourceIntents.SETTINGS_FORM_PROVIDING,
        SourceIntents.DISCOVER_SECTION_PROVIDING,
        SourceIntents.PROGRESS_PROVIDING,
        SourceIntents.MANAGED_COLLECTION_PROVIDING,
    ],
} satisfies ExtensionInfo;

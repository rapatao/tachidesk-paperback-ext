import {
    ButtonRow,
    Form,
    InputRow,
    LabelRow,
    NavigationRow,
    Section,
    SelectRow,
    StepperRow,
    ToggleRow,
    type FormSectionElement,
} from "@paperback/types";

import {
    DEFAULT_SERVER_SOURCE,
    fetchServerCategories,
    fetchServerSources,
    getAuthState,
    getCategoriesIds,
    getCategoryNameFromId,
    getCategoryRowState,
    getCategoryRowStyle,
    getLanguageCodes,
    getLanguageName,
    getMangaPerRow,
    getPassword,
    getSelectedCategories,
    getSelectedLanguages,
    getSelectedSources,
    getServerCategories,
    getServerLanguages,
    getServerSources,
    getServerURL,
    getSourceNameFromId,
    getSourceRowState,
    getSourceRowStyle,
    getSourcesIds,
    getUpdatedRowState,
    getUpdatedRowStyle,
    getUsername,
    resetSettings as resetAllSettings,
    rowStyles,
    setAuthState,
    setCategoryRowState,
    setCategoryRowStyle,
    setMangaPerRow,
    setPassword,
    setSelectedCategories,
    setSelectedLanguages,
    setSelectedSources,
    setServerCategories,
    setServerSources,
    setServerURL,
    setSourceRowState,
    setSourceRowStyle,
    setUpdatedRowState,
    setUpdatedRowStyle,
    setUsername,
    styleResolver,
    testGraphQL,
} from "./Common.js";

// ---------------------------------------------------------------------------
// Server settings page (URL + Auth)
// ---------------------------------------------------------------------------
export class ServerSettingsForm extends Form {
    serverURL = getServerURL();
    authEnabled = getAuthState();
    username = getUsername();
    password = getPassword();
    testResult = "Click on the button!";

    override requiresExplicitSubmission: boolean = true;

    async serverURLDidChange(newValue: string): Promise<void> {
        this.serverURL = newValue;
        setServerURL(newValue, true);
    }

    async authEnabledDidChange(newValue: boolean): Promise<void> {
        this.authEnabled = newValue;
        setAuthState(newValue);
    }

    async usernameDidChange(newValue: string): Promise<void> {
        this.username = newValue;
        setUsername(newValue);
    }

    async passwordDidChange(newValue: string): Promise<void> {
        this.password = newValue;
        setPassword(newValue);
    }

    async testServer(): Promise<void> {
        console.log("Testing server");
        try {
            const value = await testGraphQL();
            if (value instanceof Error) {
                this.testResult = `Error: ${value.message}`;
            } else {
                this.testResult = `Response: ${JSON.stringify(value)}`;
            }
        } catch (e) {
            this.testResult = `Error: ${e instanceof Error ? e.message : String(e)}`;
        }
        console.log(`Test results: ${this.testResult}`);
        this.reloadForm();
    }

    override async formDidSubmit(): Promise<void> {
        setServerURL(this.serverURL, false);
        this.serverURL = getServerURL();

        try {
            const serverSources = await fetchServerSources();
            const serverCategories = await fetchServerCategories();
            setServerSources(serverSources);
            setServerCategories(serverCategories);
        } catch (e) {
            console.log(`Server settings submit failed: ${e}`);
            throw new Error(
                `Failed to fetch server. ${e instanceof Error ? e.message : ""}`
            );
        }
    }

    override getSections(): FormSectionElement<unknown>[] {
        return [
            Section(
                { id: "urlSection", header: "Server Address" },
                [
                    InputRow("urlInputField", {
                        title: "Server URL",
                        value: this.serverURL,
                        onValueChange: Application.Selector(
                            this as ServerSettingsForm,
                            "serverURLDidChange"
                        ),
                    }),
                    ButtonRow("testServerButton", {
                        title: "Test Server",
                        onSelect: Application.Selector(
                            this as ServerSettingsForm,
                            "testServer"
                        ),
                    }),
                    LabelRow("testLabel", {
                        title: this.testResult,
                    }),
                ]
            ),
            Section(
                { id: "authSettings", header: "Authorization" },
                [
                    ToggleRow("authStateSwitch", {
                        title: "Enabled",
                        value: this.authEnabled,
                        onValueChange: Application.Selector(
                            this as ServerSettingsForm,
                            "authEnabledDidChange"
                        ),
                    }),
                    InputRow("usernameInputField", {
                        title: "Username",
                        value: this.username,
                        onValueChange: Application.Selector(
                            this as ServerSettingsForm,
                            "usernameDidChange"
                        ),
                    }),
                    InputRow("passwordInputField", {
                        title: "Password",
                        value: this.password,
                        isSecureEntry: true,
                        onValueChange: Application.Selector(
                            this as ServerSettingsForm,
                            "passwordDidChange"
                        ),
                    }),
                ]
            ),
        ];
    }
}

// ---------------------------------------------------------------------------
// Homepage settings page
// ---------------------------------------------------------------------------
export class HomepageSettingsForm extends Form {
    mangaPerRow = getMangaPerRow();
    updatedRowState = getUpdatedRowState();
    categoryRowState = getCategoryRowState();
    sourceRowState = getSourceRowState();
    updatedRowStyle = getUpdatedRowStyle()[0] ?? "singleRowNormal";
    categoryRowStyle = getCategoryRowStyle()[0] ?? "singleRowNormal";
    sourceRowStyle = getSourceRowStyle()[0] ?? "singleRowNormal";

    async mangaPerRowDidChange(newValue: number): Promise<void> {
        this.mangaPerRow = newValue;
        setMangaPerRow(newValue);
    }

    async updatedRowStateDidChange(newValue: boolean): Promise<void> {
        this.updatedRowState = newValue;
        setUpdatedRowState(newValue);
    }

    async categoryRowStateDidChange(newValue: boolean): Promise<void> {
        this.categoryRowState = newValue;
        setCategoryRowState(newValue);
    }

    async sourceRowStateDidChange(newValue: boolean): Promise<void> {
        this.sourceRowState = newValue;
        setSourceRowState(newValue);
    }

    async updatedRowStyleDidChange(newValue: string[]): Promise<void> {
        const style = newValue[0] ?? this.updatedRowStyle;
        this.updatedRowStyle = style;
        setUpdatedRowStyle([style]);
    }

    async categoryRowStyleDidChange(newValue: string[]): Promise<void> {
        const style = newValue[0] ?? this.categoryRowStyle;
        this.categoryRowStyle = style;
        setCategoryRowStyle([style]);
    }

    async sourceRowStyleDidChange(newValue: string[]): Promise<void> {
        const style = newValue[0] ?? this.sourceRowStyle;
        this.sourceRowStyle = style;
        setSourceRowStyle([style]);
    }

    private styleItems(): { id: string; title: string }[] {
        return rowStyles.map((style) => ({
            id: style,
            title: styleResolver(style),
        }));
    }

    override getSections(): FormSectionElement<unknown>[] {
        const styleItems = this.styleItems();

        return [
            Section(
                { id: "mangaPerRowSection", header: "Manga Per Row" },
                [
                    StepperRow("mangaPerRowStepper", {
                        title: "Manga Per Row",
                        value: Math.max(this.mangaPerRow, 1),
                        minValue: 1,
                        maxValue: 100,
                        stepValue: 1,
                        loopOver: false,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "mangaPerRowDidChange"
                        ),
                    }),
                ]
            ),
            Section(
                { id: "updatedRowSection", header: "Updated Feed" },
                [
                    ToggleRow("updatedRowStateSwitch", {
                        title: "Show",
                        value: this.updatedRowState,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "updatedRowStateDidChange"
                        ),
                    }),
                    SelectRow("updatedRowStyleSelect", {
                        title: "Style",
                        items: styleItems,
                        value: [this.updatedRowStyle],
                        layout: "list",
                        minItemCount: 1,
                        maxItemCount: 1,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "updatedRowStyleDidChange"
                        ),
                    }),
                ]
            ),
            Section(
                { id: "categoryRowSection", header: "Library Categories" },
                [
                    ToggleRow("categoryRowStateSwitch", {
                        title: "Show",
                        value: this.categoryRowState,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "categoryRowStateDidChange"
                        ),
                    }),
                    SelectRow("categoryRowStyleSelect", {
                        title: "Style",
                        items: styleItems,
                        value: [this.categoryRowStyle],
                        layout: "list",
                        minItemCount: 1,
                        maxItemCount: 1,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "categoryRowStyleDidChange"
                        ),
                    }),
                ]
            ),
            Section(
                { id: "sourceRowSection", header: "Sources" },
                [
                    ToggleRow("sourceRowStateSwitch", {
                        title: "Show",
                        value: this.sourceRowState,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "sourceRowStateDidChange"
                        ),
                    }),
                    SelectRow("sourceRowStyleSelect", {
                        title: "Style",
                        items: styleItems,
                        value: [this.sourceRowStyle],
                        layout: "list",
                        minItemCount: 1,
                        maxItemCount: 1,
                        onValueChange: Application.Selector(
                            this as HomepageSettingsForm,
                            "sourceRowStyleDidChange"
                        ),
                    }),
                ]
            ),
        ];
    }
}

// ---------------------------------------------------------------------------
// Root settings form
// ---------------------------------------------------------------------------
export class SettingsForm extends Form {
    serverSettingsForm = new ServerSettingsForm();
    homepageSettingsForm = new HomepageSettingsForm();

    private categoryItems(): { id: string; title: string }[] {
        const serverCategories = getServerCategories();
        const selected = getSelectedCategories();
        const known = getCategoriesIds(serverCategories);
        const missedSelected = selected.filter((id) => !known.includes(id));

        return [...known, ...missedSelected].map((id) => ({
            id,
            title: getCategoryNameFromId(serverCategories, id),
        }));
    }

    private languageItems(): { id: string; title: string }[] {
        const options = getLanguageCodes().concat(getServerLanguages());
        const seen = new Set<string>();
        const items: { id: string; title: string }[] = [];
        for (const code of options) {
            if (seen.has(code)) {
                continue;
            }
            seen.add(code);
            items.push({
                id: code,
                title: getLanguageName(code),
            });
        }
        return items;
    }

    private sourceItems(): { id: string; title: string }[] {
        const serverSources = getServerSources();
        const selectedLanguages = getSelectedLanguages();
        const selectedSources = getSelectedSources();

        // Filter sources by selected languages
        const filtered = Object.keys(serverSources).filter((key) => {
            const source = serverSources[key] ?? DEFAULT_SERVER_SOURCE;
            return selectedLanguages.includes(source.lang);
        });

        // Add any selected sources that aren't in the filtered list (so users can deselect them)
        const knownIds = getSourcesIds(serverSources);
        const missedSelected = selectedSources.filter(
            (id) => !knownIds.includes(id) || !filtered.includes(id)
        );

        // Deduplicate while preserving order
        const seen = new Set<string>();
        const ids: string[] = [];
        for (const id of [...filtered, ...missedSelected]) {
            if (!seen.has(id)) {
                seen.add(id);
                ids.push(id);
            }
        }

        return ids.map((id) => ({
            id,
            title: getSourceNameFromId(serverSources, id),
        }));
    }

    async categoriesDidChange(newValue: string[]): Promise<void> {
        setSelectedCategories(newValue);
    }

    async languagesDidChange(newValue: string[]): Promise<void> {
        setSelectedLanguages(newValue);
        this.reloadForm();
    }

    async sourcesDidChange(newValue: string[]): Promise<void> {
        setSelectedSources(newValue);
    }

    async resetSettings(): Promise<void> {
        resetAllSettings();
        this.serverSettingsForm = new ServerSettingsForm();
        this.homepageSettingsForm = new HomepageSettingsForm();
        this.reloadForm();
    }

    override getSections(): FormSectionElement<unknown>[] {
        const categoryItems = this.categoryItems();
        const languageItems = this.languageItems();
        const sourceItems = this.sourceItems();

        return [
            Section(
                {
                    id: "server",
                    footer:
                        "IMPORTANT NOTE: settings are more stable if you wait for your homepage section to load.",
                },
                [
                    NavigationRow("serverSettings", {
                        title: "Server Settings",
                        form: this.serverSettingsForm,
                    }),
                ]
            ),
            Section("homepage", [
                NavigationRow("homepageSettings", {
                    title: "Homepage Settings",
                    form: this.homepageSettingsForm,
                }),
            ]),
            Section("selection", [
                SelectRow("CategoriesSelection", {
                    title: "Categories",
                    items: categoryItems,
                    value: getSelectedCategories(),
                    layout: "list",
                    minItemCount: 0,
                    maxItemCount: Math.max(categoryItems.length, 1),
                    onValueChange: Application.Selector(
                        this as SettingsForm,
                        "categoriesDidChange"
                    ),
                }),
                SelectRow("languageSelection", {
                    title: "Languages",
                    items: languageItems,
                    value: getSelectedLanguages(),
                    layout: "list",
                    minItemCount: 0,
                    maxItemCount: Math.max(languageItems.length, 1),
                    onValueChange: Application.Selector(
                        this as SettingsForm,
                        "languagesDidChange"
                    ),
                }),
                SelectRow("SourcesSelection", {
                    title: "Sources",
                    items: sourceItems,
                    value: getSelectedSources(),
                    layout: "list",
                    minItemCount: 0,
                    maxItemCount: Math.max(sourceItems.length, 1),
                    onValueChange: Application.Selector(
                        this as SettingsForm,
                        "sourcesDidChange"
                    ),
                }),
            ]),
            Section("reset", [
                ButtonRow("resetSettingsButton", {
                    title: "Reset Settings",
                    onSelect: Application.Selector(this as SettingsForm, "resetSettings"),
                }),
            ]),
        ];
    }
}

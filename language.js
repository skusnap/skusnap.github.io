(() => {
    const pageUrl = new URL(window.location.href);
    const requested = pageUrl.searchParams.get("lang");
    const supported = ["en", "es", "pt-BR"];
    const preferred = navigator.language?.toLowerCase().split("-")[0];
    const preferredLanguage = preferred === "pt" ? "pt-BR" : preferred;
    const language = supported.includes(requested)
        ? requested
        : supported.includes(preferredLanguage) ? preferredLanguage : "en";

    document.documentElement.lang = language;
    for (const section of document.querySelectorAll("[data-language]")) {
        section.hidden = section.dataset.language !== language;
        if (!section.hidden && section.dataset.title) document.title = section.dataset.title;
    }
    for (const link of document.querySelectorAll("[data-language-option]")) {
        if (link.dataset.languageOption === language) link.setAttribute("aria-current", "true");
    }
})();

export function parseLocation() {
    const url = new URL(window.location.href);
    return {
        path: url.searchParams.get("path") ?? "/",
        searchTerm: url.searchParams.get("search") ?? "",
        recursive: (url.searchParams.get("recursive") ?? "false") === "true"
    };
}

export function updateLocation(state: any) {
    const url = new URL(window.location.href);
    url.searchParams.set("path", state.path);
    if (state.searchTerm) url.searchParams.set("search", state.searchTerm);
    else url.searchParams.delete("search");
    url.searchParams.set("recursive", String(state.recursive));
    window.history.pushState(state, "", url.toString());
}

import { browse, search, upload, download } from "./api.js";
import { parseLocation, updateLocation } from "./router.js";
import { renderDirectory, renderSearchResults } from "./ui.js";

async function loadFromState() {
    const state = parseLocation();
    
    (document.getElementById("pathInput") as HTMLInputElement).value = state.path;
    (document.getElementById("searchInput") as HTMLInputElement).value = state.searchTerm;
    (document.getElementById("recursiveInput") as HTMLInputElement).checked = state.recursive;
    
    if (state.searchTerm) {
        const results = await search(state.path, state.searchTerm, state.recursive);
        renderSearchResults(results);
    } else {
        const view = await browse(state.path);
        renderDirectory(view);
    }
}

function wireEvents() {
    document.getElementById("browseBtn")!.onclick = async () => {
        const state = parseLocation();
        state.path = (document.getElementById("pathInput") as HTMLInputElement).value;
        state.searchTerm = "";
        updateLocation(state);
        await loadFromState();
    };
    
    document.getElementById("searchBtn")!.onclick = async () => {
        const state = parseLocation();
        state.path = (document.getElementById("pathInput") as HTMLInputElement).value;
        state.searchTerm = (document.getElementById("searchInput") as HTMLInputElement).value;
        state.recursive = (document.getElementById("recursiveInput") as HTMLInputElement).checked;
        updateLocation(state);
        await loadFromState();
    };
    
    document.getElementById("uploadBtn")!.onclick = async () => {
        const file = (document.getElementById("uploadFile") as HTMLInputElement).files?.[0];
        if (!file) return alert("Select a file first.");
        await upload((document.getElementById("pathInput") as HTMLInputElement).value, file);
        await loadFromState();
    };
    
    window.addEventListener("downloadFile", (e: any) => download(e.detail));
    window.addEventListener("popstate", loadFromState);
}

wireEvents();
loadFromState();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { browse, search, upload, download } from "./api.js";
import { parseLocation, updateLocation } from "./router.js";
import { renderDirectory, renderSearchResults } from "./ui.js";
function loadFromState() {
    return __awaiter(this, void 0, void 0, function* () {
        const state = parseLocation();
        document.getElementById("pathInput").value = state.path;
        document.getElementById("searchInput").value = state.searchTerm;
        document.getElementById("recursiveInput").checked = state.recursive;
        if (state.searchTerm) {
            const results = yield search(state.path, state.searchTerm, state.recursive);
            renderSearchResults(results);
        }
        else {
            const view = yield browse(state.path);
            renderDirectory(view);
        }
    });
}
function wireEvents() {
    document.getElementById("browseBtn").onclick = () => __awaiter(this, void 0, void 0, function* () {
        const state = parseLocation();
        state.path = document.getElementById("pathInput").value;
        state.searchTerm = "";
        updateLocation(state);
        yield loadFromState();
    });
    document.getElementById("searchBtn").onclick = () => __awaiter(this, void 0, void 0, function* () {
        const state = parseLocation();
        state.path = document.getElementById("pathInput").value;
        state.searchTerm = document.getElementById("searchInput").value;
        state.recursive = document.getElementById("recursiveInput").checked;
        updateLocation(state);
        yield loadFromState();
    });
    document.getElementById("uploadBtn").onclick = () => __awaiter(this, void 0, void 0, function* () {
        var _a;
        const file = (_a = document.getElementById("uploadFile").files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file)
            return alert("Select a file first.");
        yield upload(document.getElementById("pathInput").value, file);
        yield loadFromState();
    });
    window.addEventListener("downloadFile", (e) => download(e.detail));
    window.addEventListener("popstate", loadFromState);
}
wireEvents();
loadFromState();

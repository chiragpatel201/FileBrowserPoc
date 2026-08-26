"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLocation = parseLocation;
exports.updateLocation = updateLocation;
function parseLocation() {
    var _a, _b, _c;
    const url = new URL(window.location.href);
    const path = (_a = url.searchParams.get("path")) !== null && _a !== void 0 ? _a : "/";
    const searchTerm = (_b = url.searchParams.get("search")) !== null && _b !== void 0 ? _b : "";
    const recursive = ((_c = url.searchParams.get("recursive")) !== null && _c !== void 0 ? _c : "false") === "true";
    return { path, searchTerm, recursive };
}
function updateLocation(state) {
    const url = new URL(window.location.href);
    url.searchParams.set("path", state.path);
    if (state.searchTerm) {
        url.searchParams.set("search", state.searchTerm);
    }
    else {
        url.searchParams.delete("search");
    }
    url.searchParams.set("recursive", String(state.recursive));
    window.history.pushState(state, "", url.toString());
}

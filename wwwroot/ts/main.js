"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const api_1 = require("./api");
const router_1 = require("./router");
const ui_1 = require("./ui");
function loadFromState() {
    return __awaiter(this, void 0, void 0, function* () {
        const state = (0, router_1.parseLocation)();
        const pathInput = document.getElementById("pathInput");
        const searchInput = document.getElementById("searchInput");
        const recursiveInput = document.getElementById("recursiveInput");
        pathInput.value = state.path;
        searchInput.value = state.searchTerm;
        recursiveInput.checked = state.recursive;
        if (state.searchTerm) {
            const results = yield (0, api_1.search)(state.path, state.searchTerm, state.recursive);
            (0, ui_1.renderSearchResults)(results);
        }
        else {
            const view = yield (0, api_1.browse)(state.path);
            (0, ui_1.renderDirectory)(view);
        }
    });
}
function wireEvents() {
    const browseBtn = document.getElementById("browseBtn");
    const searchBtn = document.getElementById("searchBtn");
    const uploadBtn = document.getElementById("uploadBtn");
    const uploadFile = document.getElementById("uploadFile");
    browseBtn.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        const pathInput = document.getElementById("pathInput");
        const state = (0, router_1.parseLocation)();
        state.path = pathInput.value || "/";
        state.searchTerm = "";
        (0, router_1.updateLocation)(state);
        yield loadFromState();
    }));
    searchBtn.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        const pathInput = document.getElementById("pathInput");
        const searchInput = document.getElementById("searchInput");
        const recursiveInput = document.getElementById("recursiveInput");
        const state = (0, router_1.parseLocation)();
        state.path = pathInput.value || "/";
        state.searchTerm = searchInput.value;
        state.recursive = recursiveInput.checked;
        (0, router_1.updateLocation)(state);
        yield loadFromState();
    }));
    uploadBtn.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        var _a;
        const pathInput = document.getElementById("pathInput");
        const file = (_a = uploadFile.files) === null || _a === void 0 ? void 0 : _a[0];
        if (!file) {
            alert("Select a file first.");
            return;
        }
        try {
            yield (0, api_1.upload)(pathInput.value || "/", file);
            alert("Upload successful.");
            yield loadFromState();
        }
        catch (e) {
            alert(`Upload failed: ${e.message}`);
        }
    }));
    window.addEventListener("downloadFile", (e) => {
        const custom = e;
        (0, api_1.download)(custom.detail);
    });
    window.addEventListener("popstate", () => __awaiter(this, void 0, void 0, function* () {
        yield loadFromState();
    }));
}
(function init() {
    return __awaiter(this, void 0, void 0, function* () {
        wireEvents();
        yield loadFromState();
    });
})();

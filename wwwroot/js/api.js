var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export function browse(path) {
    return __awaiter(this, void 0, void 0, function* () {
        const url = `/api/filebrowser/browse?path=${encodeURIComponent(path)}`;
        const res = yield fetch(url);
        return res.json();
    });
}
export function search(path, term, recursive) {
    return __awaiter(this, void 0, void 0, function* () {
        const url = `/api/filebrowser/search?path=${encodeURIComponent(path)}&term=${encodeURIComponent(term)}&recursive=${recursive}`;
        const res = yield fetch(url);
        return res.json();
    });
}
export function upload(path, file) {
    return __awaiter(this, void 0, void 0, function* () {
        const form = new FormData();
        form.append("file", file);
        const url = `/api/filebrowser/upload?path=${encodeURIComponent(path)}`;
        yield fetch(url, { method: "POST", body: form });
    });
}
export function download(path) {
    window.location.href = `/api/filebrowser/download?path=${encodeURIComponent(path)}`;
}

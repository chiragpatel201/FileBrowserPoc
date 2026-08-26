export async function browse(path: string) {
    const url = `/api/filebrowser/browse?path=${encodeURIComponent(path)}`;
    const res = await fetch(url);
    return res.json();
}

export async function search(path: string, term: string, recursive: boolean) {
    const url = `/api/filebrowser/search?path=${encodeURIComponent(path)}&term=${encodeURIComponent(term)}&recursive=${recursive}`;
    const res = await fetch(url);
    return res.json();
}

export async function upload(path: string, file: File) {
    const form = new FormData();
    form.append("file", file);
    const url = `/api/filebrowser/upload?path=${encodeURIComponent(path)}`;
    await fetch(url, { method: "POST", body: form });
}

export function download(path: string) {
    window.location.href = `/api/filebrowser/download?path=${encodeURIComponent(path)}`;
}

export function renderDirectory(view: any) {
    document.getElementById("stats")!.textContent =
        `Path: ${view.path} | Directories: ${view.directoryCount} | Files: ${view.fileCount} | Total size: ${view.totalSize} bytes`;

    const dirList = document.getElementById("dirList")!;
    dirList.innerHTML = "";
    view.directories.forEach((d: any) => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = d.name;
        link.onclick = () => {
            (document.getElementById("pathInput") as HTMLInputElement).value = d.path;
            (document.getElementById("browseBtn") as HTMLButtonElement).click();
        };
        li.appendChild(link);
        dirList.appendChild(li);
    });

    const fileList = document.getElementById("fileList")!;
    fileList.innerHTML = "";
    view.files.forEach((f: any) => {
        const li = document.createElement("li");
        li.textContent = `${f.name} (${f.size} bytes)`;
        const btn = document.createElement("button");
        btn.textContent = "Download";
        btn.onclick = () => window.dispatchEvent(new CustomEvent("downloadFile", { detail: f.path }));
        li.appendChild(btn);
        fileList.appendChild(li);
    });
}

export function renderSearchResults(results: any[]) {
    document.getElementById("stats")!.textContent = `Search results: ${results.length}`;
    document.getElementById("dirList")!.innerHTML = "";
    const fileList = document.getElementById("fileList")!;
    fileList.innerHTML = "";
    results.forEach(r => {
        const li = document.createElement("li");
        li.textContent = `${r.path} (${r.size} bytes)`;
        fileList.appendChild(li);
    });
}
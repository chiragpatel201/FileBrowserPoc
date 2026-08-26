"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderDirectory = renderDirectory;
exports.renderSearchResults = renderSearchResults;
function renderDirectory(view) {
    const stats = document.getElementById("stats");
    stats.textContent = `Path: ${view.path} | Directories: ${view.directoryCount} | Files: ${view.fileCount} | Total size: ${view.totalSize} bytes`;
    const dirList = document.getElementById("dirList");
    dirList.innerHTML = "";
    view.directories.forEach(d => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = d.name;
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const pathInput = document.getElementById("pathInput");
            pathInput.value = d.path;
            const browseBtn = document.getElementById("browseBtn");
            browseBtn.click();
        });
        li.appendChild(link);
        dirList.appendChild(li);
    });
    const fileList = document.getElementById("fileList");
    fileList.innerHTML = "";
    view.files.forEach(f => {
        const li = document.createElement("li");
        const nameSpan = document.createElement("span");
        nameSpan.textContent = `${f.name} (${f.size} bytes)`;
        const downloadBtn = document.createElement("button");
        downloadBtn.textContent = "Download";
        downloadBtn.addEventListener("click", () => {
            const event = new CustomEvent("downloadFile", { detail: f.path });
            window.dispatchEvent(event);
        });
        li.appendChild(nameSpan);
        li.appendChild(downloadBtn);
        fileList.appendChild(li);
    });
}
function renderSearchResults(results) {
    const stats = document.getElementById("stats");
    stats.textContent = `Search results: ${results.length} file(s)`;
    const dirList = document.getElementById("dirList");
    dirList.innerHTML = "";
    const fileList = document.getElementById("fileList");
    fileList.innerHTML = "";
    results.forEach(f => {
        const li = document.createElement("li");
        li.textContent = `${f.path} (${f.size} bytes)`;
        fileList.appendChild(li);
    });
}

namespace FileBrowserPoc.Models;

public class DirectoryView
{
    public string Path { get; set; } = string.Empty;
    public IReadOnlyList<DirectoryItem> Directories { get; set; } = Array.Empty<DirectoryItem>();
    public IReadOnlyList<FileItem> Files { get; set; } = Array.Empty<FileItem>();

    public int DirectoryCount => Directories.Count;
    public int FileCount => Files.Count;
    public long TotalSize => Files.Sum(f => f.Size);
}
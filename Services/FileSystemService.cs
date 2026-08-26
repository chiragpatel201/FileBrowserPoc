using FileBrowserPoc.Models;

namespace FileBrowserPoc.Services;

public class FileSystemService
{
    private readonly string _root;

    public FileSystemService(IConfiguration configuration)
    {
        _root = configuration["FileBrowser:HomeDirectory"]
                ?? throw new InvalidOperationException("HomeDirectory not configured.");
        _root = Path.GetFullPath(_root);
    }

    private string MapPath(string? relativePath)
    {
        relativePath ??= string.Empty;
        var combined = Path.GetFullPath(Path.Combine(_root, relativePath.TrimStart(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)));
        if (!combined.StartsWith(_root, StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException("Path escapes home directory.");
        }
        return combined;
    }

    public DirectoryView Browse(string? relativePath)
    {
        var fullPath = MapPath(relativePath);
        if (!Directory.Exists(fullPath))
        {
            throw new DirectoryNotFoundException("Directory not found.");
        }

        var dirInfos = Directory.GetDirectories(fullPath)
            .Select(d =>
            {
                var di = new DirectoryInfo(d);
                var rel = d.Substring(_root.Length).Replace('\\', '/');
                return new DirectoryItem
                {
                    Name = di.Name,
                    Path = rel,
                    LastModified = di.LastWriteTimeUtc
                };
            })
            .ToList();

        var fileInfos = Directory.GetFiles(fullPath)
            .Select(f =>
            {
                var fi = new FileInfo(f);
                var rel = f.Substring(_root.Length).Replace('\\', '/');
                return new FileItem
                {
                    Name = fi.Name,
                    Path = rel,
                    Size = fi.Length,
                    LastModified = fi.LastWriteTimeUtc
                };
            })
            .ToList();

        var relPath = fullPath.Substring(_root.Length).Replace('\\', '/');
        return new DirectoryView
        {
            Path = string.IsNullOrEmpty(relPath) ? "/" : relPath,
            Directories = dirInfos,
            Files = fileInfos
        };
    }

    public IEnumerable<FileItem> Search(string? relativePath, string term, bool recursive)
    {
        var fullPath = MapPath(relativePath);
        if (!Directory.Exists(fullPath))
        {
            throw new DirectoryNotFoundException("Directory not found.");
        }

        var option = recursive ? SearchOption.AllDirectories : SearchOption.TopDirectoryOnly;
        var files = Directory.EnumerateFiles(fullPath, "*", option);

        foreach (var file in files)
        {
            var fi = new FileInfo(file);
            if (!fi.Name.Contains(term, StringComparison.OrdinalIgnoreCase))
                continue;

            var rel = file.Substring(_root.Length).Replace('\\', '/');
            yield return new FileItem
            {
                Name = fi.Name,
                Path = rel,
                Size = fi.Length,
                LastModified = fi.LastWriteTimeUtc
            };
        }
    }

    public async Task UploadAsync(string? relativePath, string fileName, Stream content)
    {
        var dirPath = MapPath(relativePath);
        Directory.CreateDirectory(dirPath);

        var target = Path.Combine(dirPath, fileName);
        var fullTarget = Path.GetFullPath(target);
        if (!fullTarget.StartsWith(_root, StringComparison.OrdinalIgnoreCase))
        {
            throw new InvalidOperationException("Upload path escapes home directory.");
        }

        await using var fs = new FileStream(fullTarget, FileMode.Create, FileAccess.Write, FileShare.None);
        await content.CopyToAsync(fs);
    }

    public (Stream Stream, string ContentType, string FileName) Download(string relativeFilePath)
    {
        var fullPath = MapPath(relativeFilePath);
        if (!File.Exists(fullPath))
        {
            throw new FileNotFoundException("File not found.");
        }

        var fi = new FileInfo(fullPath);
        var stream = new FileStream(fullPath, FileMode.Open, FileAccess.Read, FileShare.Read);
        var contentType = "application/octet-stream";
        return (stream, contentType, fi.Name);
    }
}
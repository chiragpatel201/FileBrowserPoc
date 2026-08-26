using FileBrowserPoc.Models;
using FileBrowserPoc.Services;
using Microsoft.AspNetCore.Mvc;

namespace FileBrowserPoc.Controllers;

[ApiController]
[Route("api/filebrowser")]
public class FileBrowserController : ControllerBase
{
    private readonly FileSystemService _fs;

    public FileBrowserController(FileSystemService fs)
    {
        _fs = fs;
    }

    [HttpGet("browse")]
    public ActionResult<DirectoryView> Browse([FromQuery] string? path)
    {
        try
        {
            var view = _fs.Browse(path);
            return Ok(view);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("search")]
    public ActionResult<IEnumerable<FileItem>> Search(
        [FromQuery] string? path,
        [FromQuery] string term,
        [FromQuery] bool recursive = false)
    {
        if (string.IsNullOrWhiteSpace(term))
            return BadRequest(new { error = "Search term is required." });

        try
        {
            var results = _fs.Search(path, term, recursive).ToList();
            return Ok(results);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPost("upload")]
    [RequestSizeLimit(104_857_600)] // 100 MB
    public async Task<IActionResult> Upload([FromQuery] string? path, IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest(new { error = "File is required." });

        try
        {
            await using var stream = file.OpenReadStream();
            await _fs.UploadAsync(path, file.FileName, stream);
            return Ok(new { message = "Upload successful." });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("download")]
    public IActionResult Download([FromQuery] string path)
    {
        try
        {
            var (stream, contentType, fileName) = _fs.Download(path);
            return File(stream, contentType, fileName);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}
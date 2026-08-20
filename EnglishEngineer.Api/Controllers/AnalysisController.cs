using EnglishEngineer.Api.Models;
using EnglishEngineer.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EnglishEngineer.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalysisController : ControllerBase
{
    private readonly OllamaService _ollamaService;

    public AnalysisController(OllamaService ollamaService)
    {
        _ollamaService = ollamaService;
    }

    [HttpPost]
    public async Task<ActionResult<AnalysisResult>> Analyze(
        AnalyzeRequest request,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Answer))
            return BadRequest("Answer must not be empty.");

        var result = await _ollamaService.AnalyzeAsync(
            request.Question,
            request.Answer,
            cancellationToken);

        return Ok(result);
    }
}
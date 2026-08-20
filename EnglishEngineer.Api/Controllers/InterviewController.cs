using EnglishEngineer.Api.Models;
using EnglishEngineer.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace EnglishEngineer.Api.Controllers;

[ApiController]
[Route("api/interview")]
public class InterviewController : ControllerBase
{
    private readonly OllamaService _ollamaService;

    public InterviewController(OllamaService ollamaService)
    {
        _ollamaService = ollamaService;
    }

    [HttpPost("follow-up")]
    public async Task<ActionResult<FollowUpResponse>> FollowUp(
        FollowUpRequest request,
        CancellationToken cancellationToken)
    {
        var question =
            await _ollamaService.GenerateFollowUpQuestionAsync(
                request.Question,
                request.Answer,
                request.Feedback,
                request.Level,
                cancellationToken);

        return Ok(new FollowUpResponse
        {
            Question = question
        });
    }
}
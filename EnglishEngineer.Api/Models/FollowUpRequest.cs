namespace EnglishEngineer.Api.Models;

public sealed class FollowUpRequest
{
    public string Question { get; init; } = string.Empty;

    public string Answer { get; init; } = string.Empty;

    public string Feedback { get; init; } = string.Empty;

    public string Level { get; init; } = "Senior";
}
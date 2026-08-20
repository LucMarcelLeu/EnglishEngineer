namespace EnglishEngineer.Api.Models;

public sealed record AnalysisResult(
    int Grammar,
    int Vocabulary,
    int Naturalness,
    int TechnicalClarity,
    double Overall,
    string[]? Strengths,
    string[]? Improvements,
    string? BetterVersion);
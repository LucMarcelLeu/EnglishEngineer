using System.Net.Http.Json;
using System.Text.Json;
using EnglishEngineer.Api.Models;

namespace EnglishEngineer.Api.Services;

public sealed class OllamaService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    public OllamaService(
        HttpClient httpClient,
        IConfiguration configuration)
    {
        _httpClient = httpClient;
        _configuration = configuration;
    }

    public async Task<AnalysisResult> AnalyzeAsync(
        string question,
        string answer,
        CancellationToken cancellationToken = default)
    {
        var model = _configuration["Ollama:Model"] ?? "llama3.2";

        var prompt = $$"""
            You are an English language coach specialized in software engineering interviews.

            Analyze the following interview answer from a software engineer.

            Interview question:
            {{question}}

            Candidate's answer:
            {{answer}}

            Evaluate the answer in these areas:

            - Grammar
            - Vocabulary
            - Naturalness of English
            - Technical clarity

            Give each category a score from 1 to 10.

            Also provide:
            - strengths
            - improvements
            - a more natural version of the candidate's answer

            Important:
            - Preserve the candidate's technical meaning.
            - Do not invent technical information.
            - Do not make the answer unnecessarily complicated.
            - The improved version should still sound like a real software engineer speaking English.
            - Return ONLY valid JSON.
            - Do not use Markdown.
            - Do not add explanations outside the JSON.

            Use exactly this JSON structure:

            {
              "grammar": 0,
              "vocabulary": 0,
              "naturalness": 0,
              "technicalClarity": 0,
              "overall": 0,
              "strengths": [],
              "improvements": [],
              "betterVersion": ""
            }
            """;

        var request = new
        {
            model,
            prompt,
            stream = false,
            format = "json"
        };

        using var response = await _httpClient.PostAsJsonAsync(
            "/api/generate",
            request,
            cancellationToken);

        response.EnsureSuccessStatusCode();

        var rawResponse =
            await response.Content.ReadAsStringAsync(cancellationToken);

        var jsonOptions = new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        };

        var ollamaResponse =
            JsonSerializer.Deserialize<OllamaResponse>(
                rawResponse,
                jsonOptions);

        if (ollamaResponse is null)
        {
            throw new InvalidOperationException(
                "Ollama returned an empty response.");
        }

        if (string.IsNullOrWhiteSpace(ollamaResponse.Response))
        {
            throw new InvalidOperationException(
                "Ollama response does not contain analysis JSON.");
        }

        var result =
            JsonSerializer.Deserialize<AnalysisResult>(
                ollamaResponse.Response,
                jsonOptions);

        return result
            ?? throw new InvalidOperationException(
                "Ollama returned invalid analysis JSON.");
    }

    public async Task<string> GenerateFollowUpQuestionAsync(
    string question,
    string answer,
    string feedback,
    string level,
    CancellationToken cancellationToken = default)
    {
        var model =
            _configuration["Ollama:Model"] ?? "llama3.2";

        var prompt = $$"""
        You are a technical interviewer conducting a software engineering interview.

        Your goal is to ask one relevant follow-up question based on the candidate's answer.

        Original interview question:
        {{question}}

        Candidate's answer:
        {{answer}}

        Feedback about the answer:
        {{feedback}}

        Instructions:

        - Base the follow-up question ONLY on information explicitly present in the candidate's answer.
        - NEVER invent technologies, methods, tools, architectures, results, metrics or experiences that the candidate did not mention.
        - NEVER assume that the candidate used a particular technical approach.
        - If the candidate uses an unclear, unusual, ambiguous or possibly incorrect technical term, do not assume what the candidate means.
        - If such a term is important to the meaning of the answer, ask the candidate to clarify the term.
        - Do not reinterpret or replace an unclear term with a technical term that sounds more plausible.
        - If the candidate's answer is vague, incomplete or technically unclear, ask a clarification question.
        - If the candidate did not provide enough technical detail, ask them to explain what they actually did.
        - Do not introduce new technical terminology unless it was already mentioned by the candidate.
        - Do not try to make the candidate's answer sound more technical.
        - Do not correct the candidate's English in the question.
        - The question must be natural spoken English.
        - The question must be appropriate for a software engineering interview.
        - Ask exactly ONE question.
        - Keep the question concise.
        - Do not repeat the original interview question
        
        Use exactly this JSON structure:

        {
          "question": ""
        }
        """;

        var request = new
        {
            model,
            prompt,
            stream = false,
            format = "json"
        };

        using var response =
            await _httpClient.PostAsJsonAsync(
                "/api/generate",
                request,
                cancellationToken);

        response.EnsureSuccessStatusCode();

        var rawResponse =
            await response.Content.ReadAsStringAsync(
                cancellationToken);

        var jsonOptions = new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        };

        try
        {
            var ollamaResponse =
                JsonSerializer.Deserialize<OllamaResponse>(
                    rawResponse,
                    jsonOptions);

            if (ollamaResponse is null)
            {
                throw new InvalidOperationException(
                    "Ollama returned an empty response.");
            }

            var result =
                JsonSerializer.Deserialize<FollowUpResponse>(
                    ollamaResponse.Response,
                    new JsonSerializerOptions
                    {
                        PropertyNameCaseInsensitive = true
                    });

            if (result is null)
            {
                throw new InvalidOperationException(
                    "Ollama returned invalid follow-up JSON.");
            }

            return result.Question;
        }
        catch (JsonException ex)
        {
            throw new InvalidOperationException(
                $"JSON parsing failed: {ex.Message}\n\nRAW RESPONSE:\n{rawResponse}",
                ex);
        }
    }

    private sealed class OllamaResponse
    {
        public string Response { get; set; } = string.Empty;
    }
}
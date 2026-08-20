using EnglishEngineer.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("EnglishEngineerWeb", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddHttpClient<OllamaService>((serviceProvider, client) =>
{
    var configuration = serviceProvider
        .GetRequiredService<IConfiguration>();

    var baseUrl = configuration["Ollama:BaseUrl"]
                  ?? "http://localhost:11434";

    client.BaseAddress = new Uri(baseUrl);
});

var app = builder.Build();

app.UseCors("EnglishEngineerWeb");
app.MapControllers();

app.Run();
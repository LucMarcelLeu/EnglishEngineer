# English Engineer

**Technical English training for software engineers — powered by local AI.**

English Engineer is a personal full-stack application designed to help
software engineers practice technical English in realistic interview
situations.

Instead of traditional vocabulary or grammar exercises, the application
simulates a technical software engineering interview:

**Question → Answer → AI Feedback → Follow-up → Next Question → Session Summary**

The application uses a locally running LLM through Ollama to analyze answers,
generate contextual follow-up questions and provide structured feedback.

---

## Features

### Technical Interview Questions

Questions are organized by technical category and difficulty level.

**Categories**

- General
- Architecture
- C# / .NET
- Cloud
- DevOps
- System Design
- Behavioral

**Difficulty**

- Junior
- Mid
- Senior
- Staff

---

### AI-Powered Answer Analysis

Each answer is evaluated in four areas:

| Area | Description |
| --- | --- |
| Grammar | Grammatical correctness |
| Vocabulary | General and technical vocabulary |
| Natural English | How naturally the answer sounds |
| Technical Clarity | How clearly the technical concept is explained |

The AI also provides:

- Overall score
- Strengths
- Areas for improvement
- A more natural version of the answer

The improved answer is instructed to preserve the candidate's original
technical meaning and not introduce information that was not present in
the original answer.

---

### Contextual Follow-up Questions

A real technical interview does not simply move from one question to the
next.

English Engineer can generate a follow-up question based on the candidate's
answer and the previous analysis.

For example:

> **Question:**  
> How would you approach modernizing a legacy application?

> **Answer:**  
> We had an old authentication system which was difficult to maintain.

> **Follow-up:**  
> What were the main technical risks you considered during the migration?

Follow-up questions are treated as part of the current conversation and do
not advance the main interview question counter.

---

### Technical Term Clarification

The application explicitly instructs the AI **not to guess the meaning of
unclear technical terms**.

For example, if a candidate says:

> We used groo to solve the problem.

The AI should not invent an explanation for "groo".

Instead, it should ask:

> Can you explain what you mean by "groo" in this context?

This makes the conversation more realistic and reduces the risk of the LLM
hallucinating technical meaning.

---

### Session Summary

After completing an interview, English Engineer aggregates the actual results
from all answered questions.

Example:

```text
INTERVIEW SUMMARY

Overall                 6.9 / 10

Grammar                 5.8 / 10
Vocabulary              5.5 / 10
Natural English         6.5 / 10
Technical Clarity       7.8 / 10

4 questions answered
2 AI follow-ups
```
---

## Architecture

English Engineer uses a lightweight full-stack architecture consisting of a
React frontend, an ASP.NET Core API and a locally running LLM through Ollama.

```text
┌─────────────────────────────────────┐
│              React UI               │
│                                     │
│  Interview Questions                │
│  Answer Input                       │
│  AI Feedback                        │
│  Follow-up Questions                │
│  Session Summary                    │
└──────────────────┬──────────────────┘
                   │
                   │ HTTP / JSON
                   ▼
┌─────────────────────────────────────┐
│          ASP.NET Core API            │
│                                     │
│  Answer Analysis                    │
│  Follow-up Generation               │
│  Interview Logic                    │
│  Structured JSON Handling            │
└──────────────────┬──────────────────┘
                   │
                   │ HTTP
                   ▼
┌─────────────────────────────────────┐
│               Ollama                 │
│                                     │
│             llama3.2                 │
│                                     │
│          Local LLM inference         │
└─────────────────────────────────────┘
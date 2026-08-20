import type { AnalysisResult } from '../models/analysis';

interface SessionSummaryProps {
    results: AnalysisResult[];
    questionCount: number;
    followUpCount: number;
    onRestart: () => void;
}

export function SessionSummary({
    results,
    questionCount,
    followUpCount,
    onRestart
}: SessionSummaryProps) {
    if (results.length === 0) {
        return null;
    }

    const average = (selector: (result: AnalysisResult) => number) =>
        results.reduce((sum, result) => sum + selector(result), 0) /
        results.length;

    const grammar = average(result => result.grammar);
    const vocabulary = average(result => result.vocabulary);
    const naturalness = average(result => result.naturalness);
    const technicalClarity = average(result => result.technicalClarity);
    const overall = average(result => result.overall);

    const strengths = [
        ...new Set(
            results.flatMap(result => result.strengths)
        )
    ];

    const improvements = [
        ...new Set(
            results.flatMap(result => result.improvements)
        )
    ];

    const formatScore = (score: number) =>
        score.toFixed(1);

    return (
        <section className="session-summary">

            <div className="summary-header">
                <div>
                    <div className="summary-eyebrow">
                        INTERVIEW SUMMARY
                    </div>

                    <h2>Your Interview Results</h2>

                    <p className="summary-description">
                        A summary of your performance across the interview.
                    </p>
                </div>

                <div className="summary-meta">
                    <span>
                        {questionCount} questions answered
                    </span>

                    <span>
                        {followUpCount} AI follow-ups
                    </span>
                </div>
            </div>


            {/* Overall score */}

            <div className="overall-score-card">

                <div className="overall-score">
                    {formatScore(overall)}
                </div>

                <div className="overall-label">
                    Overall
                </div>

                <div className="overall-scale">
                    out of 10
                </div>

            </div>


            {/* Individual scores */}

            <div className="score-grid">

                <ScoreCard
                    label="Grammar"
                    score={grammar}
                />

                <ScoreCard
                    label="Vocabulary"
                    score={vocabulary}
                />

                <ScoreCard
                    label="Natural English"
                    score={naturalness}
                />

                <ScoreCard
                    label="Technical Clarity"
                    score={technicalClarity}
                />

            </div>


            {/* Feedback */}

            <div className="feedback-grid">

                <FeedbackSection
                    title="WHAT YOU DID WELL"
                    items={strengths}
                    variant="positive"
                />

                <FeedbackSection
                    title="AREAS TO IMPROVE"
                    items={improvements}
                    variant="improvement"
                />

            </div>


            {/* Restart */}

            <div className="summary-actions">

                <button
                    type="button"
                    className="restart-button"
                    onClick={onRestart}
                >
                    Start Again
                </button>

            </div>

        </section>
    );
}


interface ScoreCardProps {
    label: string;
    score: number;
}

function ScoreCard({
    label,
    score
}: ScoreCardProps) {
    return (
        <div className="score-card">

            <div className="score-card-label">
                {label}
            </div>

            <div className="score-card-value">
                {score.toFixed(1)}
                <span>/10</span>
            </div>

            <div className="score-bar">

                <div
                    className="score-bar-fill"
                    style={{
                        width: `${Math.min(score * 10, 100)}%`
                    }}
                />

            </div>

        </div>
    );
}


interface FeedbackSectionProps {
    title: string;
    items: string[];
    variant: 'positive' | 'improvement';
}

function FeedbackSection({
    title,
    items,
    variant
}: FeedbackSectionProps) {
    return (
        <div className={`feedback-section ${variant}`}>

            <div className="feedback-title">
                {title}
            </div>

            <ul>

                {items.map((item, index) => (
                    <li key={`${item}-${index}`}>
                        <span className="feedback-icon">
                            {variant === 'positive' ? '✓' : '→'}
                        </span>

                        <span>
                            {item}
                        </span>
                    </li>
                ))}

            </ul>

        </div>
    );
}
import type { AnalysisResult as AnalysisResultModel } from '../models/analysis';

interface AnalysisResultProps {
    result: AnalysisResultModel;
}

export function AnalysisResult({
    result
}: AnalysisResultProps) {
    return (
        <section className="result">
            <div className="section-label">YOUR FEEDBACK</div>

            <div className="scores">
                <div>
                    <span>Grammar</span>
                    <strong>{result.grammar}/10</strong>
                </div>

                <div>
                    <span>Vocabulary</span>
                    <strong>{result.vocabulary}/10</strong>
                </div>

                <div>
                    <span>Natural English</span>
                    <strong>{result.naturalness}/10</strong>
                </div>

                <div>
                    <span>Technical Clarity</span>
                    <strong>{result.technicalClarity}/10</strong>
                </div>
            </div>

            <div className="feedback-section">
                <h3>What you did well</h3>

                <ul>
                    {result.strengths.map((strength, index) => (
                        <li key={index}>{strength}</li>
                    ))}
                </ul>
            </div>

            <div className="feedback-section">
                <h3>What you can improve</h3>

                <ul>
                    {result.improvements.map((improvement, index) => (
                        <li key={index}>{improvement}</li>
                    ))}
                </ul>
            </div>

            <div className="better-version">
                <h3>A more natural version</h3>

                <p>{result.betterVersion}</p>
            </div>
        </section>
    );
}
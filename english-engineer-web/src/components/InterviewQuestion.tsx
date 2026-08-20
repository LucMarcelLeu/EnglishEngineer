interface InterviewQuestionProps {
    question: string;
}

export function InterviewQuestion({
    question
}: InterviewQuestionProps) {
    return (
        <section className="question-card">
            <div className="section-label">
                INTERVIEW QUESTION
            </div>

            <p>{question}</p>
        </section>
    );
}
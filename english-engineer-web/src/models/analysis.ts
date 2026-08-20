export interface AnalysisResult {
    grammar: number;
    vocabulary: number;
    naturalness: number;
    technicalClarity: number;
    overall: number;
    strengths: string[];
    improvements: string[];
    betterVersion: string;
}

export interface AnalyzeRequest {
    question: string;
    answer: string;
}
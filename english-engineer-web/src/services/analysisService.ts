import type { AnalysisResult, AnalyzeRequest } from '../models/analysis';

const API_URL = 'http://localhost:5262/api';

export async function analyzeAnswer(
    request: AnalyzeRequest
): Promise<AnalysisResult> {
    const response = await fetch(`${API_URL}/analysis`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
    });

    if (!response.ok) {
        throw new Error(`Analysis failed: ${response.status}`);
    }

    return response.json();
}

export interface FollowUpRequest {
    question: string;
    answer: string;
    feedback: string;
    level: string;
}

export interface FollowUpResponse {
    question: string;
}

export async function generateFollowUp(
    request: FollowUpRequest
): Promise<FollowUpResponse> {
    const response = await fetch(`${API_URL}/interview/follow-up`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(request)
        }
    );

    if (!response.ok) {
        throw new Error(
            'Unable to generate follow-up question.'
        );
    }

    return response.json();
}


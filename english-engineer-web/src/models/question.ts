export type QuestionCategory =
    | 'General'
    | 'Architecture'
    | 'CSharp'
    | 'Cloud'
    | 'DevOps'
    | 'SystemDesign'
    | 'Behavioral';

export type QuestionLevel =
    | 'Junior'
    | 'Mid'
    | 'Senior'
    | 'Staff';

export interface InterviewQuestion {
    id: number;
    category: QuestionCategory;
    level: QuestionLevel;
    text: string;
}
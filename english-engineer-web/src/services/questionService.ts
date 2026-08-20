import type {
    InterviewQuestion,
    QuestionCategory,
    QuestionLevel
} from '../models/question';

import { questions } from '../data/question';

export function getQuestions(
    category?: QuestionCategory,
    level?: QuestionLevel
): InterviewQuestion[] {
    return questions.filter(question => {
        const categoryMatches =
            !category || question.category === category;

        const levelMatches =
            !level || question.level === level;

        return categoryMatches && levelMatches;
    });
}
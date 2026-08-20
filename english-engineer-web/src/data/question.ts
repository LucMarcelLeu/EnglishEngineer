import type { InterviewQuestion } from '../models/question';

export const questions: InterviewQuestion[] = [
    {
        id: 1,
        category: 'General',
        level: 'Senior',
        text:
            'Tell me about a challenging technical problem you solved and how you approached it.'
    },

    {
        id: 2,
        category: 'Architecture',
        level: 'Senior',
        text:
            'Tell me about an architectural decision you made and the trade-offs you considered.'
    },

    {
        id: 3,
        category: 'Architecture',
        level: 'Senior',
        text:
            'How do you approach modernizing a large legacy application without disrupting the business?'
    },

    {
        id: 4,
        category: 'Architecture',
        level: 'Senior',
        text:
            'How do you decide whether a system should be split into microservices or remain a monolith?'
    },

    {
        id: 5,
        category: 'CSharp',
        level: 'Senior',
        text:
            'What are some design principles you consider important when building a large C# application?'
    },

    {
        id: 6,
        category: 'Cloud',
        level: 'Senior',
        text:
            'Tell me about a system you migrated to the cloud and the challenges you encountered.'
    },

    {
        id: 7,
        category: 'DevOps',
        level: 'Senior',
        text:
            'How have you improved the deployment process of a production application?'
    },

    {
        id: 8,
        category: 'SystemDesign',
        level: 'Senior',
        text:
            'How would you design a scalable system that processes a large amount of data in real time?'
    },

    {
        id: 9,
        category: 'Behavioral',
        level: 'Senior',
        text:
            'Tell me about a situation where you disagreed with a technical decision made by your team.'
    },

    {
        id: 10,
        category: 'Architecture',
        level: 'Staff',
        text:
            'How would you establish a long-term technical architecture across several product teams?'
    },

    {
        id: 11,
        category: 'SystemDesign',
        level: 'Staff',
        text:
            'How would you design a distributed system that needs to scale across multiple regions?'
    }
];
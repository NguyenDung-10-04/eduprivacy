export type QuizQuestion = { question: string; options: string[]; correct: number; explanation: string };

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'What is the main difference between cybersecurity and data privacy?',
    options: [
      'They mean exactly the same thing.',
      'Cybersecurity protects systems and information from attacks; data privacy is about using personal information appropriately.',
      'Cybersecurity is only about passwords; data privacy is only about laws.',
    ],
    correct: 1,
    explanation: 'Cybersecurity guards systems, networks, and information against unauthorized access. Data privacy makes sure personal information is collected, used, shared, and kept appropriately. They work together.',
  },
  {
    question: 'Why should schools evaluate educational applications before using them?',
    options: [
      'To check how the app collects, stores, shares, and protects student information.',
      'Because every new app is dangerous.',
      'Evaluation is only needed for paid apps.',
    ],
    correct: 0,
    explanation: 'Reviewing an app first helps a school understand what student data it handles and whether its privacy and security practices meet school policies and legal requirements.',
  },
  {
    question: 'Who should have access to confidential student records?',
    options: [
      'Anyone who works at the school.',
      'Any app the school uses.',
      'Only authorized people who need the information for a legitimate educational purpose.',
    ],
    correct: 2,
    explanation: 'Access should be limited to authorized individuals with a real need. This principle, often called "need to know" or least privilege, reduces the chance of misuse or exposure.',
  },
];

export function scoreQuiz(answers: Record<number, number>, questions: QuizQuestion[] = quizQuestions) {
  return questions.reduce((total, q, i) => total + (answers[i] === q.correct ? 1 : 0), 0);
}

export interface Question {
  id: number;
  category: 'Access Control' | 'Passport & ID' | 'Diplomatic Terms' | 'Patrol & Rounds' | 'Crisis Management' | 'Public Interaction';
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  translation: string;
  explanation: string;
}

export interface Flashcard {
  id: number;
  word: string;
  category: 'Access Control' | 'Passport & ID' | 'Diplomatic Terms' | 'Patrol & Rounds' | 'Crisis Management' | 'Public Interaction';
  translation: string;
  pronunciationHint?: string;
  englishExample: string;
  portugueseExample: string;
}

export interface QuizProgress {
  currentQuestionIndex: number;
  answeredQuestions: { [questionId: number]: number }; // questionId -> selectedOptionIndex
  isAnswered: boolean;
  score: number;
}

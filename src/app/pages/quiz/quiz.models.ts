export type QuizCategory = 'plastico' | 'vidrio' | 'carton' | 'papel' | 'metal' | 'general';

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  category: QuizCategory;
  text: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
}

export interface QuizState {
  status: 'idle' | 'in-progress' | 'completed';
  questions: Question[];
  currentIndex: number;
  answers: UserAnswer[];
  score: number;
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}

export interface QuizOptions {
  category?: QuizCategory;
  questionCount?: number;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  scoreDisplay: string;
  answers: UserAnswer[];
  category?: QuizCategory;
  weakCategory?: string;
}

export interface AnswerResult {
  isCorrect: boolean;
  correctOptionId: string;
  explanation: string;
}

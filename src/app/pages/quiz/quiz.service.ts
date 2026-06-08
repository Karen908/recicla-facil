import { Injectable, signal, computed, WritableSignal, Signal } from '@angular/core';
import { Question, QuizState, QuizOptions, QuizResult, AnswerResult, UserAnswer, QuizCategory } from './quiz.models';
import { QUESTION_BANK } from './quiz-questions';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  private state: WritableSignal<QuizState> = signal<QuizState>({
    status: 'idle',
    questions: [],
    currentIndex: 0,
    answers: [],
    score: 0,
  });

  readonly quizState: Signal<QuizState> = this.state.asReadonly();
  readonly currentQuestion: Signal<Question | null> = computed(() => {
    const s = this.state();
    if (s.status !== 'in-progress' || s.questions.length === 0) {
      return null;
    }
    return s.questions[s.currentIndex];
  });

  readonly progress: Signal<number> = computed(() => {
    const s = this.state();
    if (s.questions.length === 0) return 0;
    return s.answers.length / s.questions.length;
  });

  readonly isLastQuestion: Signal<boolean> = computed(() => {
    const s = this.state();
    return s.currentIndex === s.questions.length - 1;
  });

  readonly quizResult: Signal<QuizResult> = computed(() => {
    const s = this.state();
    const weakCat = this.getWeakCategory();
    return {
      totalQuestions: s.questions.length,
      correctAnswers: s.score,
      scorePercentage: s.questions.length > 0 ? Math.round((s.score / s.questions.length) * 100) : 0,
      scoreDisplay: `${s.score}/${s.questions.length}`,
      answers: s.answers,
      weakCategory: weakCat ?? undefined,
    };
  });

  readonly scoreDisplay: Signal<string> = computed(() => {
    const s = this.state();
    return `${s.score}/${s.questions.length}`;
  });

  startQuiz(options?: QuizOptions): void {
    let questions = [...QUESTION_BANK];
    if (options?.category) {
      questions = questions.filter((q) => q.category === options.category);
    }

    const shuffled = this.shuffleArray(questions);
    const count = Math.min(options?.questionCount ?? 10, shuffled.length);
    const selectedQuestions = shuffled.slice(0, count).map((q) => ({
      ...q,
      options: this.shuffleArray(q.options),
    }));

    this.state.set({
      status: 'in-progress',
      questions: selectedQuestions,
      currentIndex: 0,
      answers: [],
      score: 0,
    });
  }

  submitAnswer(questionId: string, selectedOptionId: string): AnswerResult {
    const currentQuestion = this.state().questions[this.state().currentIndex];
    const isCorrect = currentQuestion.correctOptionId === selectedOptionId;
    const answer: UserAnswer = {
      questionId,
      selectedOptionId,
      isCorrect,
    };

    this.state.update((current) => ({
      ...current,
      answers: [...current.answers, answer],
      score: isCorrect ? current.score + 1 : current.score,
    }));

    return {
      isCorrect,
      correctOptionId: currentQuestion.correctOptionId,
      explanation: currentQuestion.explanation,
    };
  }

  nextQuestion(): void {
    const nextIndex = this.state().currentIndex + 1;
    if (nextIndex >= this.state().questions.length) {
      this.state.update((current) => ({
        ...current,
        status: 'completed',
      }));
    } else {
      this.state.update((current) => ({
        ...current,
        currentIndex: nextIndex,
      }));
    }
  }

  resetQuiz(): void {
    this.state.set({
      status: 'idle',
      questions: [],
      currentIndex: 0,
      answers: [],
      score: 0,
    });
  }

  getWeakCategory(): string | null {
    const s = this.state();
    const incorrectAnswers = s.answers.filter((a) => !a.isCorrect);
    if (incorrectAnswers.length === 0) {
      return null;
    }

    const errorsByCategory = new Map<QuizCategory, number>();
    for (const answer of incorrectAnswers) {
      const question = s.questions.find((q) => q.id === answer.questionId);
      if (question) {
        const count = errorsByCategory.get(question.category) ?? 0;
        errorsByCategory.set(question.category, count + 1);
      }
    }

    let maxErrors = 0;
    let weakCategory: string | null = null;
    for (const [category, count] of errorsByCategory) {
      if (count > maxErrors) {
        maxErrors = count;
        weakCategory = category;
      }
    }

    return weakCategory;
  }

  private shuffleArray<T>(array: T[]): T[] {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
}

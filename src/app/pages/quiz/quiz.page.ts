import { Component, OnInit, Signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonButtons,
  IonBackButton,
  IonProgressBar,
} from '@ionic/angular/standalone';
import { QuizService } from './quiz.service';
import { Question, QuizState, AnswerResult } from './quiz.models';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonButtons,
    IonBackButton,
    IonProgressBar,
  ],
})
export class QuizPage implements OnInit {
  quizState: Signal<QuizState>;
  currentQuestion: Signal<Question | null>;
  progress: Signal<number>;
  isLastQuestion: Signal<boolean>;
  selectedOption: string | null = null;
  answerResult: AnswerResult | null = null;

  constructor(
    private quizService: QuizService,
    private router: Router,
  ) {
    this.quizState = this.quizService.quizState;
    this.currentQuestion = this.quizService.currentQuestion;
    this.progress = this.quizService.progress;
    this.isLastQuestion = this.quizService.isLastQuestion;
  }

  ngOnInit(): void {
    this.quizService.startQuiz({ questionCount: 10 });
  }
  selectOption(optionId: string): void {
    if (this.answerResult) return;
    this.selectedOption = optionId;
  }
  submitAnswer(): void {
    const question = this.currentQuestion();
    if (!question || !this.selectedOption) return;
    this.answerResult = this.quizService.submitAnswer(question.id, this.selectedOption);
  }

  nextQuestion(): void {
    if (this.isLastQuestion()) {
      this.quizService.nextQuestion();
      this.router.navigate(['/quiz/result']);
    } else {
      this.quizService.nextQuestion();
      this.selectedOption = null;
      this.answerResult = null;
    }
  }
  getOptionClass(optionId: string): string {
    const classes: string[] = [];

    if (this.selectedOption === optionId) {
      classes.push('selected');
    }
    if (this.answerResult) {
      if (optionId === this.answerResult.correctOptionId) {
        classes.push('correct');
      } else if (this.selectedOption === optionId && !this.answerResult.isCorrect) {
        classes.push('incorrect');
      }
    }
    return classes.join(' ');
  }
}

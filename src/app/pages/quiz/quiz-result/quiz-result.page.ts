import { Component, OnInit, Signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { leafOutline } from 'ionicons/icons';
import { QuizService } from '../quiz.service';
import { QuizResult } from '../quiz.models';

@Component({
  selector: 'app-quiz-result',
  templateUrl: './quiz-result.page.html',
  styleUrls: ['./quiz-result.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton, IonIcon],
})
export class QuizResultPage implements OnInit {
  quizResult: Signal<QuizResult>;
  scoreDisplay: Signal<string>;
  scorePercentage: Signal<number>;
  feedbackMessage: Signal<string>;
  weakCategory: Signal<string | null>;

  constructor(
    private quizService: QuizService,
    private router: Router,
  ) {
    addIcons({ leafOutline });

    this.quizResult = this.quizService.quizResult;
    this.scoreDisplay = this.quizService.scoreDisplay;

    this.scorePercentage = computed(() => this.quizResult().scorePercentage);

    this.weakCategory = computed(() => this.quizResult().weakCategory ?? null);

    this.feedbackMessage = computed(() => {
      const percentage = this.scorePercentage();
      const weak = this.weakCategory();
      return this.getFeedbackMessage(percentage, weak);
    });
  }

  ngOnInit(): void {}
  retryQuiz(): void {
    this.quizService.resetQuiz();
    this.router.navigate(['/quiz']);
  }

  goHome(): void {
    this.quizService.resetQuiz();
    this.router.navigate(['/home']);
  }

  private getFeedbackMessage(percentage: number, weakCategory: string | null): string {
    if (percentage === 100) return '¡Excelente! Eres un experto en reciclaje';
    if (percentage >= 80) return '¡Buen trabajo! Estás cerca de ser un experto en reciclaje';
    if (percentage >= 60) {
      if (weakCategory) return `¡Puedes mejorar en ${weakCategory}!`;
      return '¡Buen intento! Sigue aprendiendo sobre reciclaje';
    }
    if (weakCategory) return `¡Puedes mejorar en ${weakCategory}!`;
    return '¡No te rindas! Repasa las categorías y vuelve a intentarlo';
  }
}

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full',
  },

  {
    path: 'splash',
    loadComponent: () =>
      import('./pages/splash/splash.page').then((m) => m.SplashPage),
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePage),
  },

  {
    path: 'categories',
    loadComponent: () =>
      import('./pages/categories/categories.page').then(
        (m) => m.CategoriesPage
      ),
  },

  {
    path: 'quiz',
    loadComponent: () =>
      import('./pages/quiz/quiz.page').then((m) => m.QuizPage),
  },

  {
    path: 'quiz/result',
    loadComponent: () =>
      import('./pages/quiz/quiz-result/quiz-result.page').then(
        (m) => m.QuizResultPage
      ),
  },
  {
    path: 'plastico',
    loadComponent: () => import('./pages/plastico/plastico.page').then( m => m.PlasticoPage)
  },
  {
    path: 'vidrio',
    loadComponent: () => import('./pages/vidrio/vidrio.page').then( m => m.VidrioPage)
  },
  {
    path: 'carton',
    loadComponent: () => import('./pages/carton/carton.page').then( m => m.CartonPage)
  },
  {
    path: 'papel',
    loadComponent: () => import('./pages/papel/papel.page').then( m => m.PapelPage)
  },
  {
    path: 'metal',
    loadComponent: () => import('./pages/metal/metal.page').then( m => m.MetalPage)
  },

];
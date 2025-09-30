import { Routes } from '@angular/router';

export const routes: Routes = [
  // Redirection par défaut vers dashboard
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./mobile/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./mobile/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  {
    path: 'parrainage',
    loadComponent: () => import('./mobile/parrainage/parrainage.page').then( m => m.ParrainagePage)
  },
  {
    path: 'payment',
    loadComponent: () => import('./mobile/payment/payment.page').then( m => m.PaymentPage)
  },
  {
    path: 'histPay',
    loadComponent: () => import('./mobile/hist-pay/hist-pay.component').then( m => m.HistPayComponent)
  },
  {
    path: 'rapport',
    loadComponent: () => import('./mobile/rapport/rapport.page').then( m => m.RapportPage)
  },
  {
    path: 'suivi',
    loadComponent: () => import('./mobile/suivi/suivi.page').then( m => m.SuiviPage)
  },
  {
    path: 'profile/:id',
    loadComponent: () => import('./mobile/profile/profile.page').then( m => m.ProfilePage)
  },
  {
    path: 'register',
    loadComponent: () => import('./mobile/register/register.page').then( m => m.RegisterPage)
  },
 
  {
    path: 'start',
    loadComponent: () => import('./mobile/start-page/start-page.page').then(m => m.StartPage)
  },
  {
    path: 'screen',
    loadComponent: () => import('./mobile/screen-page/screen-page.page').then(m => m.ScreenPage)
  },

];

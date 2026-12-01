import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { NotFound } from './features/errors/not-found/not-found';
import { Demo01 } from './features/demonstrations/demo01/demo01';
import { Demo02 } from './features/demonstrations/demo02/demo02';
import { Demonstrations } from './features/demonstrations/demonstrations';

export const routes: Routes = [
  {
    title: 'Bootcamp IA Angular',
    path: 'home',
    component: Home, // Eagerly Loading
  },

  // Redirection en cas de path vide
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  // Routes enfants (base commune)
  {
    path: 'demonstrations',
    children: [
      { path: '', component: Demonstrations },
      { path: 'demo01', component: Demo01 },
      { path: 'demo02', component: Demo02 },
    ],
  },

  // Sous-routing externe
  // Charge le composant démonstration
  // À l'intérieur, je charge les sous-composants
  {
    path: 'demos',
    loadComponent: () => import ("./features/demonstrations/demonstrations").then(f => f.Demonstrations),
    loadChildren: () =>
      import('./features/demonstrations/demonstrations.routes').then((f) => f.routes),
  },

  // Wild Card - Capture toutes les routes (⚠️ à placer en dernier)
  {
    path: '**',
    component: NotFound,
  },
];

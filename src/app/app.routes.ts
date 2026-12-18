import { Routes } from '@angular/router';
import { Vitrine } from './vitrine/vitrine';

export const routes: Routes = [
  { path: '', component: Vitrine, title: 'Lucas Carvalho — Desenvolvedor Java/Spring + Dados & BI' },
  { path: '**', redirectTo: '' },
];

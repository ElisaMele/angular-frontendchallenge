import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@domains/cocktails/pages/cocktail-list-page/cocktail-list-page').then(
        (m) => m.CocktailListPage,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
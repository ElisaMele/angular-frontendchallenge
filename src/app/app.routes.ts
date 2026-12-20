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
    path: 'cocktails/:id',
    loadComponent: () =>
      import('@domains/cocktails/pages/cocktail-detail-page/cocktail-detail-page').then(
        (m) => m.CocktailDetailPage,
      ),
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('@domains/cocktails/pages/cocktail-favorites-page/cocktail-favorites-page').then(
        (m) => m.CocktailFavoritesPage,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
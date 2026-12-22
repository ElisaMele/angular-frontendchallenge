import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CocktailFavorites } from '@domains/cocktails/cocktail-favorites';
import { CocktailCard } from '@domains/cocktails/components/cocktail-card/cocktail-card';

@Component({
  selector: 'app-cocktail-favorites-page',
  imports: [CocktailCard, RouterLink],
  templateUrl: './cocktail-favorites-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CocktailFavoritesPage {
  private readonly favoritesService = inject(CocktailFavorites);
  readonly favorites = this.favoritesService.favorites;
}
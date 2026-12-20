import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cocktail } from '@domains/cocktails/cocktail';
import { CocktailFavorites } from '@domains/cocktails/cocktail-favorites';

@Component({
  selector: 'app-cocktail-card',
  imports: [RouterLink],
  templateUrl: './cocktail-card.html',
})
export class CocktailCard {
  private readonly favoritesService = inject(CocktailFavorites);

  readonly drink = input.required<Cocktail>();
  readonly isFavorite = computed(() =>
    this.favoritesService.isFavorite(this.drink().idDrink),
  );

  onToggleFavorite(): void {
    this.favoritesService.toggle(this.drink());
  }
}
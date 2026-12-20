import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CocktailFavorites } from '@domains/cocktails/cocktail-favorites';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  private readonly favoritesService = inject(CocktailFavorites);
  readonly favoritesCount = computed(() => this.favoritesService.favorites().length);
}

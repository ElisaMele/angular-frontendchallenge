import { Component, inject, signal } from '@angular/core';
import { CocktailApi } from '@domains/cocktails/cocktail-api';

@Component({
  selector: 'app-cocktail-list-page',
  templateUrl: './cocktail-list-page.html',
})
export class CocktailListPage {
  private readonly cocktailApi = inject(CocktailApi);

  readonly query = signal('');
  readonly cocktails = this.cocktailApi.searchByName(this.query);

  onSearch(event: Event, term: string): void {
    event.preventDefault();
    this.query.set(term.trim());
  }
}
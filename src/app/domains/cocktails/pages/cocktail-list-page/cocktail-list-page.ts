import { Component, inject, signal } from '@angular/core';
import { CocktailApi, SearchType } from '@domains/cocktails/cocktail-api';

@Component({
  selector: 'app-cocktail-list-page',
  templateUrl: './cocktail-list-page.html',
})
export class CocktailListPage {
  private readonly cocktailApi = inject(CocktailApi);

  readonly query = signal('');
  readonly searchType = signal<SearchType>('name');
  readonly cocktails = this.cocktailApi.search(this.query, this.searchType);

  onSearch(event: Event, term: string, type: string): void {
    event.preventDefault();
    this.searchType.set(type as SearchType);
    this.query.set(term.trim());
  }

  onClear(input: HTMLInputElement): void {
    input.value = '';
    this.query.set('');
  }
}
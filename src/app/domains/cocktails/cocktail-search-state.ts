import { Injectable, signal } from '@angular/core';
import { SearchType } from './cocktail-api';

@Injectable({ providedIn: 'root' })
export class CocktailSearchState {
  readonly pageSize = 8;
  readonly query = signal('');
  readonly searchType = signal<SearchType>('name');
  readonly selectedType = signal<SearchType>('name');
  readonly visibleCount = signal(this.pageSize);
  scrollPosition = { x: 0, y: 0 };

  saveScroll(x: number, y: number): void {
    this.scrollPosition = { x, y };
  }

  resetScroll(): void {
    this.scrollPosition = { x: 0, y: 0 };
  }
}
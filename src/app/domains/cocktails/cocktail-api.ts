import { Injectable, Signal } from '@angular/core';
import { HttpResourceRequest, httpResource } from '@angular/common/http';
import { environment } from '@env/environment';
import { CocktailResponse } from './cocktail';

export type SearchType = 'name' | 'ingredient' | 'id';
@Injectable({ providedIn: 'root' })
export class CocktailApi {
search(query: Signal<string>, type: Signal<SearchType>) {
    return httpResource<CocktailResponse>((): HttpResourceRequest => {
      const value = query().trim();

      if (!value) {
        return {
          url: `${environment.apiUrl}/filter.php`,
          params: { a: 'Alcoholic' },
        };
      }

      if (type() === 'ingredient') {
        return {
          url: `${environment.apiUrl}/filter.php`,
          params: { i: value },
        };
      }

      if (type() === 'id') {
        return {
          url: `${environment.apiUrl}/lookup.php`,
          params: { i: value },
        };
      }

      return {
        url: `${environment.apiUrl}/search.php`,
        params: { s: value },
      };
    });
  }

  getById(id: Signal<string>) {
    return httpResource<CocktailResponse>(() => ({
      url: `${environment.apiUrl}/lookup.php`,
      params: { i: id() },
    }));
  }
}




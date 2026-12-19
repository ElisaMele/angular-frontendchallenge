import { Injectable, Signal } from '@angular/core';
import { HttpResourceRequest, httpResource } from '@angular/common/http';
import { environment } from '@env/environment';
import { CocktailResponse } from './cocktail';

@Injectable({ providedIn: 'root' })
export class CocktailApi {
  searchByName(name: Signal<string>) {
    return httpResource<CocktailResponse>((): HttpResourceRequest => {
      const value = name().trim();

      if (value) {
        return {
          url: `${environment.apiUrl}/search.php`,
          params: { s: value },
        };
      }

      return {
        url: `${environment.apiUrl}/search.php`,
        params: { f: 'a' },
      };
    });
  }
}




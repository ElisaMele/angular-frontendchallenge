import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cocktail-detail-page',
  imports: [RouterLink],
  templateUrl: './cocktail-detail-page.html',
})
export class CocktailDetailPage {
  readonly id = input.required<string>();
}
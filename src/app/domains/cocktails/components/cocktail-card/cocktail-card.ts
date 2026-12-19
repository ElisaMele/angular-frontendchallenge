import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cocktail } from '@domains/cocktails/cocktail';

@Component({
  selector: 'app-cocktail-card',
  imports: [RouterLink],
  templateUrl: './cocktail-card.html',
})
export class CocktailCard {
  readonly drink = input.required<Cocktail>();
}
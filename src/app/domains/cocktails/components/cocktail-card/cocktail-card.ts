import { Component, input } from '@angular/core';
import { Cocktail } from '@domains/cocktails/cocktail';

@Component({
  selector: 'app-cocktail-card',
  templateUrl: './cocktail-card.html',
})
export class CocktailCard {
  readonly drink = input.required<Cocktail>();
}
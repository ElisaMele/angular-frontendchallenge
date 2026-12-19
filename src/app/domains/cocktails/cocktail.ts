export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string;
}

export interface CocktailResponse {
  drinks: Cocktail[] | null;
}
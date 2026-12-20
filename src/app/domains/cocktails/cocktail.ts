export interface Cocktail {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string;
  strCategory?: string;
  strAlcoholic?: string;
  strGlass?: string;
  strInstructions?: string;
  strInstructionsES?: string | null;
  [key: string]: string | null | undefined;
}

export interface CocktailResponse {
  drinks: Cocktail[] | null;
}
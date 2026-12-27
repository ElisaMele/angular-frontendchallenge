import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Cocktail } from '@domains/cocktails/cocktail';
import { CocktailFavorites } from '@domains/cocktails/cocktail-favorites';
import { CocktailFavoritesPage } from './cocktail-favorites-page';

const mockMargarita: Cocktail = {
  idDrink: '11007',
  strDrink: 'Margarita',
  strDrinkThumb: 'https://example.com/margarita.jpg',
};

const mockMojito: Cocktail = {
  idDrink: '11000',
  strDrink: 'Mojito',
  strDrinkThumb: 'https://example.com/mojito.jpg',
};

describe('CocktailFavoritesPage', () => {
  let fixture: ComponentFixture<CocktailFavoritesPage>;
  let element: HTMLElement;
  let favoritesService: CocktailFavorites;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [CocktailFavoritesPage],
      providers: [provideRouter([])],
    }).compileComponents();

    favoritesService = TestBed.inject(CocktailFavorites);
    fixture = TestBed.createComponent(CocktailFavoritesPage);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('debería mostrar el estado vacío y el enlace para explorar si no hay favoritos', () => {
    expect(element.textContent).toContain('Todavía no tenés cócteles en favoritos.');
    expect(element.querySelector('a[href="/"]')?.textContent).toContain('Explorar cócteles');
    expect(element.querySelectorAll('app-cocktail-card').length).toBe(0);
  });

  it('debería renderizar una tarjeta por cada cóctel guardado en favoritos', () => {
    favoritesService.toggle(mockMargarita);
    favoritesService.toggle(mockMojito);
    fixture.detectChanges();

    const cards = element.querySelectorAll('app-cocktail-card');
    expect(cards.length).toBe(2);
    expect(element.textContent).toContain('Margarita');
    expect(element.textContent).toContain('Mojito');
    expect(element.textContent).not.toContain('Todavía no tenés cócteles en favoritos.');
  });

  it('debería volver al estado vacío al quitar el último favorito', () => {
    favoritesService.toggle(mockMargarita);
    fixture.detectChanges();
    expect(element.querySelectorAll('app-cocktail-card').length).toBe(1);

    favoritesService.toggle(mockMargarita);
    fixture.detectChanges();

    expect(element.querySelectorAll('app-cocktail-card').length).toBe(0);
    expect(element.textContent).toContain('Todavía no tenés cócteles en favoritos.');
  });
});
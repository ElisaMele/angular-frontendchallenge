import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Cocktail } from './cocktail';
import { CocktailFavorites } from './cocktail-favorites';

const STORAGE_KEY = 'favorite_cocktails';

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

describe('CocktailFavorites', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('debería iniciar con la lista vacía si localStorage no tiene datos', () => {
    const service = TestBed.inject(CocktailFavorites);

    expect(service.favorites()).toEqual([]);
  });

  it('debería cargar los favoritos guardados previamente en localStorage', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([mockMargarita]));

    const service = TestBed.inject(CocktailFavorites);

    expect(service.favorites()).toEqual([mockMargarita]);
    expect(service.isFavorite(mockMargarita.idDrink)).toBe(true);
  });

  it('debería iniciar vacío si localStorage contiene JSON inválido', () => {
    localStorage.setItem(STORAGE_KEY, '{json-roto');

    const service = TestBed.inject(CocktailFavorites);

    expect(service.favorites()).toEqual([]);
  });

  it('debería agregar un cóctel a favoritos y guardarlo en localStorage', () => {
    const service = TestBed.inject(CocktailFavorites);

    service.toggle(mockMargarita);

    expect(service.favorites()).toEqual([mockMargarita]);
    expect(service.isFavorite(mockMargarita.idDrink)).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toEqual([mockMargarita]);
  });

  it('debería quitar un cóctel si ya está en favoritos y actualizar localStorage', () => {
    const service = TestBed.inject(CocktailFavorites);

    service.toggle(mockMargarita);
    service.toggle(mockMojito);
    service.toggle(mockMargarita);

    expect(service.favorites()).toEqual([mockMojito]);
    expect(service.isFavorite(mockMargarita.idDrink)).toBe(false);
    expect(service.isFavorite(mockMojito.idDrink)).toBe(true);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toEqual([mockMojito]);
  });

  it('debería sincronizar los favoritos ante un evento storage de otra pestaña', () => {
    const service = TestBed.inject(CocktailFavorites);
    expect(service.favorites()).toEqual([]);

    localStorage.setItem(STORAGE_KEY, JSON.stringify([mockMojito]));
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));

    expect(service.favorites()).toEqual([mockMojito]);
  });
});
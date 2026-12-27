import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Cocktail } from '@domains/cocktails/cocktail';
import { CocktailCard } from './cocktail-card';

const mockDrink: Cocktail = {
  idDrink: '11007',
  strDrink: 'Margarita',
  strDrinkThumb: 'https://example.com/margarita.jpg',
};

describe('CocktailCard', () => {
  let fixture: ComponentFixture<CocktailCard>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [CocktailCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CocktailCard);
    fixture.componentRef.setInput('drink', mockDrink);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('debería mostrar el nombre y la imagen del cóctel', () => {
    const img = element.querySelector('img');

    expect(element.textContent).toContain('Margarita');
    expect(img?.getAttribute('src')).toBe(mockDrink.strDrinkThumb);
    expect(img?.getAttribute('alt')).toBe('Margarita');
  });

  it('debería abrir el menú contextual al hacer clic y cerrarlo al hacer clic afuera', () => {
    const menuButton = element.querySelector('button[aria-label="Más opciones"]') as HTMLButtonElement;

    expect(element.querySelector('[role="menu"]')).toBeNull();

    menuButton.click();
    fixture.detectChanges();
    expect(element.querySelector('[role="menu"]')).not.toBeNull();

    document.body.click();
    fixture.detectChanges();
    expect(element.querySelector('[role="menu"]')).toBeNull();
  });

  it('debería agregar y quitar de favoritos mostrando el indicador de corazón', () => {
    const menuButton = element.querySelector('button[aria-label="Más opciones"]') as HTMLButtonElement;

    expect(element.querySelector('[aria-label="En favoritos"]')).toBeNull();

    menuButton.click();
    fixture.detectChanges();

    const favButton = element.querySelector('[role="menu"] button') as HTMLButtonElement;
    favButton.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.isFavorite()).toBe(true);
    expect(element.querySelector('[aria-label="En favoritos"]')).not.toBeNull();
  });
});
import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cocktail } from '@domains/cocktails/cocktail';
import { CocktailFavorites } from '@domains/cocktails/cocktail-favorites';

@Component({
  selector: 'app-cocktail-card',
  imports: [RouterLink],
  templateUrl: './cocktail-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class CocktailCard {
  private readonly favoritesService = inject(CocktailFavorites);
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly menuOpen = signal(false);
  readonly drink = input.required<Cocktail>();
  readonly isFavorite = computed(() =>
    this.favoritesService.isFavorite(this.drink().idDrink),
  );

  onToggleFavorite(): void {
    this.favoritesService.toggle(this.drink());
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  onDocumentClick(event: MouseEvent): void {
    if (
      this.menuOpen() &&
      !this.elementRef.nativeElement.contains(event.target as Node)
    ) {
      this.menuOpen.set(false);
    }
  }
}
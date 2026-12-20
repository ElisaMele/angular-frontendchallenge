import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { Cocktail } from './cocktail';

const STORAGE_KEY = 'favorite_cocktails';

@Injectable({ providedIn: 'root' })
export class CocktailFavorites {
    private readonly destroyRef = inject(DestroyRef);
    private readonly _favorites = signal<Cocktail[]>(this.loadFromStorage());
    readonly favorites = this._favorites.asReadonly();

    constructor() {
        const onStorage = (event: StorageEvent): void => {
            if (event.key === STORAGE_KEY || event.key === null) {
                this._favorites.set(this.loadFromStorage());
            }
        };

        window.addEventListener('storage', onStorage);
        this.destroyRef.onDestroy(() => window.removeEventListener('storage', onStorage));
    }

    isFavorite(id: string): boolean {
        return this._favorites().some((drink) => drink.idDrink === id);
    }

    toggle(drink: Cocktail): void {
        const exists = this.isFavorite(drink.idDrink);

        const updated = exists
            ? this._favorites().filter((item) => item.idDrink !== drink.idDrink)
            : [...this._favorites(), drink];

        this._favorites.set(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }

    private loadFromStorage(): Cocktail[] {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? (JSON.parse(raw) as Cocktail[]) : [];
        } catch {
            return [];
        }
    }
}
import { Component, inject, signal } from '@angular/core';
import { CocktailApi, SearchType } from '@domains/cocktails/cocktail-api';
import { CocktailCard } from '@domains/cocktails/components/cocktail-card/cocktail-card';
@Component({
    selector: 'app-cocktail-list-page',
    imports: [CocktailCard],
    templateUrl: './cocktail-list-page.html',
})
export class CocktailListPage {
    private readonly cocktailApi = inject(CocktailApi);

    readonly query = signal('');
    readonly searchType = signal<SearchType>('name');
    readonly selectedType = signal<SearchType>('name');
    readonly searchError = signal('');
    readonly cocktails = this.cocktailApi.search(this.query, this.searchType);

    onSearch(event: Event, term: string, type: string): void {
        event.preventDefault();
        const value = term.trim();
        const selectedType = type as SearchType;


        if (selectedType === 'name' && value.length > 50) {
            this.searchError.set('El nombre no puede superar los 50 caracteres.');
            return;
        }

        if (selectedType === 'id' && value && !/^\d+$/.test(value)) {
            this.searchError.set('El ID debe contener solo números.');
            return;
        }

        this.searchError.set('');
        this.searchType.set(selectedType);
        this.query.set(value);

    }


    onTypeChange(type: string, input: HTMLInputElement): void {
        this.selectedType.set(type as SearchType);
        this.searchError.set('');

        if (type === 'id') {
            input.value = input.value.replace(/\D/g, '');
        }
    }

    onInput(input: HTMLInputElement): void {
        if (this.selectedType() === 'id') {
            input.value = input.value.replace(/\D/g, '');
        }
    }

    onClear(input: HTMLInputElement): void {
        input.value = '';
        this.searchError.set('');
        this.query.set('');
    }
}
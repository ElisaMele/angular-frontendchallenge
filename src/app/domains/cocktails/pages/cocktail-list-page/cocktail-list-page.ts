import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { CocktailApi, SearchType } from '@domains/cocktails/cocktail-api';
import { CocktailCard } from '@domains/cocktails/components/cocktail-card/cocktail-card';
@Component({
    selector: 'app-cocktail-list-page',
    imports: [CocktailCard],
    templateUrl: './cocktail-list-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CocktailListPage {
    private readonly cocktailApi = inject(CocktailApi);

    readonly query = signal('');
    readonly searchType = signal<SearchType>('name');
    readonly selectedType = signal<SearchType>('name');
    readonly searchError = signal('');
    readonly cocktails = this.cocktailApi.search(this.query, this.searchType);

    private readonly pageSize = 8;
    readonly visibleCount = signal(this.pageSize);

    readonly allCocktails = computed(() => {
        const drinks = this.cocktails.value()?.drinks;
        return Array.isArray(drinks) ? drinks : [];
    });

    readonly visibleCocktails = computed(() =>
        this.allCocktails().slice(0, this.visibleCount()),
    );

    readonly hasMore = computed(
        () => this.visibleCount() < this.allCocktails().length,
    );

    loadMore(): void {
        this.visibleCount.update((count) => count + this.pageSize);
    }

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
        this.visibleCount.set(this.pageSize);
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
        this.visibleCount.set(this.pageSize);
    }

    private readonly loadMoreTrigger = viewChild<ElementRef<HTMLElement>>('loadMoreTrigger');

    constructor() {
        effect((onCleanup) => {
            const trigger = this.loadMoreTrigger()?.nativeElement;
            if (!trigger) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0]?.isIntersecting && this.hasMore()) {
                        this.loadMore();
                    }
                },
                { rootMargin: '200px' },
            );

            observer.observe(trigger);
            onCleanup(() => observer.disconnect());
        });
    }
}
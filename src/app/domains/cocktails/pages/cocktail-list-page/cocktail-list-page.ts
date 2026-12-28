import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { CocktailApi, SearchType } from '@domains/cocktails/cocktail-api';
import { CocktailSearchState } from '@domains/cocktails/cocktail-search-state';
import { CocktailCard } from '@domains/cocktails/components/cocktail-card/cocktail-card';
@Component({
    selector: 'app-cocktail-list-page',
    imports: [CocktailCard],
    templateUrl: './cocktail-list-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CocktailListPage {
    private readonly cocktailApi = inject(CocktailApi);
    private readonly searchState = inject(CocktailSearchState);
    private readonly destroyRef = inject(DestroyRef);

    readonly query = this.searchState.query;
    readonly searchType = this.searchState.searchType;
    readonly selectedType = this.searchState.selectedType;
    readonly visibleCount = this.searchState.visibleCount;
    readonly searchError = signal('');

    readonly cocktails = this.cocktailApi.search(this.query, this.searchType);

    private readonly onlyLettersRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
    private readonly pageSize = 8;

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

        if (selectedType === 'name') {
            if (value.length > 50) {
                this.searchError.set('El nombre no puede superar los 50 caracteres.');
                return;
            }
            if (value && !this.onlyLettersRegex.test(value)) {
                this.searchError.set('El nombre solo puede contener letras.');
                return;
            }
        }

        if (selectedType === 'ingredient' && value && !this.onlyLettersRegex.test(value)) {
            this.searchError.set('El ingrediente solo puede contener letras.');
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
        this.searchState.resetScroll();
    }

    onTypeChange(type: string, input: HTMLInputElement): void {
        this.selectedType.set(type as SearchType);
        this.searchError.set('');
        this.sanitizeInput(input);
    }

    onInput(input: HTMLInputElement): void {
        this.sanitizeInput(input);
    }

    private sanitizeInput(input: HTMLInputElement): void {
        const type = this.selectedType();

        if (type === 'id') {
            input.value = input.value.replace(/\D/g, '');
            return;
        }

        input.value = input.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '');

        if (type === 'name' && input.value.length > 50) {
            input.value = input.value.slice(0, 50);
        }
    }

    onClear(input: HTMLInputElement): void {
        input.value = '';
        this.searchError.set('');
        this.query.set('');
        this.visibleCount.set(this.pageSize);
        this.searchState.resetScroll();
    }

    private readonly loadMoreTrigger = viewChild<ElementRef<HTMLElement>>('loadMoreTrigger');

    constructor() {

        let scrollRestored = false;

        const onScroll = () => {
            if (!scrollRestored) return;
            this.searchState.saveScroll(window.scrollX, window.scrollY);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        this.destroyRef.onDestroy(() => {
            window.removeEventListener('scroll', onScroll);
        });

        effect(() => {
            if (scrollRestored || this.cocktails.isLoading()) return;

            const { x, y } = this.searchState.scrollPosition;
            if (x === 0 && y === 0) {
                scrollRestored = true;
                return;
            }

            if (this.visibleCocktails().length > 0) {
                setTimeout(() => {
                    window.scrollTo(x, y);
                    scrollRestored = true;
                }, 50);
            }
        });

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
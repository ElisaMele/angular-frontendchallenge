import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CocktailApi } from '@domains/cocktails/cocktail-api';

@Component({
    selector: 'app-cocktail-detail-page',
    imports: [RouterLink],
    templateUrl: './cocktail-detail-page.html',
})
export class CocktailDetailPage {
    private readonly cocktailApi = inject(CocktailApi);

    readonly id = input.required<string>();
    readonly cocktailResource = this.cocktailApi.getById(this.id);
    readonly drink = computed(() => this.cocktailResource.value()?.drinks?.[0] ?? null);

    readonly ingredients = computed(() => {
        const current = this.drink();
        if (!current) return [];

        const items: string[] = [];
        for (let i = 1; i <= 15; i++) {
            const ingredient = current[`strIngredient${i}`]?.trim();
            const measure = current[`strMeasure${i}`]?.trim();

            if (ingredient) {
                items.push(measure ? `${measure} ${ingredient}` : ingredient);
            }
        }
        return items;
    });
}
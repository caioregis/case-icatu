import { Component, computed, inject } from '@angular/core';
import { FavoritesService } from '@core/services/favorites';

@Component({
  selector: 'app-favorites',
  imports: [],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class Favorites {
  private favoritesService = inject(FavoritesService)

  favorites$ = computed(() => Array.from(this.favoritesService.favorites$()));

  constructor() {
    this.favoritesService.get();
  }
}

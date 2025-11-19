import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { IGiphy } from '../interfaces/igiphy';
import { IGif } from '../interfaces/igif';
import { map, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GifsService {
  private http = inject(HttpClient);

  trendingGifs = signal<IGif[]>([]);

  // Control de l caché de búsquedas
  searchHistory = signal<Record<string, IGif[]>>(this.getHistorialFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  // Get Trending Gifs
  loadTrendingGifs(): void {
    this.http
      .get<IGiphy>(`${environment.ApiUrl}/gifs/trending`, {
        params: {
          api_key: environment.ApiGiphy,
          limit: 15,
          offset: 0,
          rating: 'r',
          country_code: 'ES',
          region: 'ES',
          bundle: `messaging_non_clips`,
        },
      })
      .subscribe((resp) => {
        const gifs: IGif[] = [];
        resp.data.forEach((item) => {
          gifs.push({
            id: item.id,
            titulo: item.title,
            url: item.images.original.url,
          });
        });
        this.trendingGifs.set(gifs);
        console.log('__trendingGifs en el servicio: ', this.trendingGifs());
      });
  }

  searchGifs(query: string): Observable<IGiphy> {
    return this.http
      .get<IGiphy>(`${environment.ApiUrl}/gifs/search`, {
        params: {
          api_key: environment.ApiGiphy,
          q: query,
          limit: 15,
          offset: 0,
          country_code: 'ES',
          region: 'ES',
          bundle: `messaging_non_clips`,
        },
      })
      .pipe(
        map((resp) => resp),

        // Historial de búsquedas
        tap((resp) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLocaleLowerCase()]: resp.data.map((item) => ({
              id: item.id,
              titulo: item.title,
              url: item.images.original.url,
            })),
          }));
          console.log('__searchHistory: ', this.searchHistory());
          this.saveHistorialToLocalStorage();
        })
      );
  }

  // get el historial de búsquedas
  getHistorial(query: string): IGif[] {
    const key = query?.toLocaleLowerCase() ?? '';
    return this.searchHistory()[key] || [];
  }

  // Guardar el historial de búsquedas en localStorage
  saveHistorialToLocalStorage(): void {
    localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory()));
  }

  // Recuperar el historial de búsquedas desde localStorage
  getHistorialFromLocalStorage(): Record<string, IGif[]> {
    const history = localStorage.getItem('searchHistory') ?? '';
    return history ? JSON.parse(history) : {};
  }
}

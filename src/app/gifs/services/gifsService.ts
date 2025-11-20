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

  trendingGifs = signal<IGif[]>([]); // Almacenar los gifs en una señal array [gif,gif.gif,...]

  gifPack3 = signal<IGif[][]>(this.agruparGifsByRows(this.trendingGifs(), 3));
  loadingTrendingGifs = signal<boolean>(false);
  private paginaActual = signal<number>(0);

  // Control de l caché de búsquedas
  searchHistory = signal<Record<string, IGif[]>>(this.getHistorialFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    // this.loadTrendingGifs();
  }

  // Get Trending Gifs
  loadTrendingGifs(): void {
    // si aún está cargando, no hacer nada
    if (this.loadingTrendingGifs()) return;

    this.loadingTrendingGifs.set(true);

    console.log('__Antes de Cargando página de trendingGifs: ', this.paginaActual());
    this.http
      .get<IGiphy>(`${environment.ApiUrl}/gifs/trending`, {
        params: {
          api_key: environment.ApiGiphy,
          limit: 10,
          offset: this.paginaActual() * 10,
          rating: 'g',
          country_code: 'ES',
          region: 'ES',
          bundle: `messaging_non_clips`,
        },
      })
      .subscribe(resp => {
        console.log('__respuesta resp.meta de la API de Giphy trendingGifs(): ', resp.meta);

        if (!resp.data || resp.data.length === 0) {
          this.loadingTrendingGifs.set(false);
          console.warn(`____La API no ha devuleto nada ${resp.meta.msg}`);
          return;
        }
        const gifs: IGif[] = [];
        resp.data.forEach(item => {
          gifs.push({
            id: item.id,
            titulo: item.title,
            url: item.images.original.url,
          });
        });
        // añadir los nuevos gifs al array existente
        this.trendingGifs.update(currentGifs => [...currentGifs, ...gifs]);
        this.gifPack3.set(this.agruparGifsByRows(this.trendingGifs(), 3));
        this.paginaActual.update(page => page + 1);

        console.log('__trendingGifs en el servicio trendingGifs(): ', this.trendingGifs().length);

        this.loadingTrendingGifs.set(false);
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
        map(resp => resp),

        // Historial de búsquedas
        tap(resp => {
          this.searchHistory.update(history => ({
            ...history,
            [query.toLocaleLowerCase()]: resp.data.map(item => ({
              id: item.id,
              titulo: item.title,
              url: item.images.original.url,
            })),
          }));
          // console.log('__searchHistory: ', this.searchHistory());

          // Guardar el historial de búsquedas en localStorage
          this.saveHistorialToLocalStorage();
        })
      );
  }

  // get el historial de búsquedas
  getHistorial(query: string): IGif[] {
    const key = query?.toLocaleLowerCase() ?? '';
    return this.searchHistory()[key] || [];
  }

  // Limpiar el historial de búsquedas
  clearHistorial(): void {
    this.searchHistory.set({});
    this.saveHistorialToLocalStorage();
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

  // Convierte el array de gifs en grupos de arrays [[gif,gif,gif], [gif,gif,gif], ...]
  agruparGifsByRows(gifs: IGif[], itemsPerRow: number): IGif[][] {
    const groupedGifs: IGif[][] = [];
    for (let i = 0; i < gifs.length; i += itemsPerRow) {
      groupedGifs.push(gifs.slice(i, i + itemsPerRow));
    }
    console.log('__agruparGifsByRows groupedGifs: ', groupedGifs);
    return groupedGifs;
  }
}

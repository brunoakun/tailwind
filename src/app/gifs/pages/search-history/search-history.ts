import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifsService } from '../../services/gifsService';
import { GifList } from '../../components/gif-list/gif-list';

@Component({
  selector: 'app-search-history',
  imports: [GifList],
  templateUrl: './search-history.html',
  styleUrl: './search-history.css',
})
export default class SearchHistory {
  constructor(private router: Router) {}

  gifsSrv = inject(GifsService);

  q = toSignal(inject(ActivatedRoute).params.pipe(map((params: Params) => params['query'])));

  gifsByKey = computed(() => {
    const key = this.q();
    return this.gifsSrv.getHistorial(key);
  });

  clearSearchHistory() {
    this.gifsSrv.clearHistorial();
     this.gifsSrv.trendingGifs.set([]);
    this.router.navigate(['/panel/search']);
  }
}

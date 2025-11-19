import { Component } from '@angular/core';
import { GifsService } from '../../services/gifsService';
import { GifList } from '../../components/gif-list/gif-list';
import { IGif } from '../../interfaces/igif';



@Component({
  selector: 'app-search',
  imports: [GifList],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export default class Search {
  constructor(public gifsSrv: GifsService) {}

  buscar(query: string) {
    this.gifsSrv.searchGifs(query).subscribe((resp) => {
      const gifs: IGif[] = resp.data.map((item) => ({
        id: item.id,
        titulo: item.title,
        url: item.images.original.url,
      }));
      this.gifsSrv.trendingGifs.set(gifs);
      console.log('__gifs encontrados: ', gifs);
    });
  }
}

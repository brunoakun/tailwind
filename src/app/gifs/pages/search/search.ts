// componentes
import { Component, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';

// servicios
import { GifsService } from '../../services/gifsService';

// interfaces
import { IGif } from '../../interfaces/igif';

@Component({
  selector: 'app-search',
  imports: [GifList],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export default class Search {
  imgList = signal<IGif[]>([]);
  constructor(public gifsSrv: GifsService) {}

  buscar(query: string) {
    this.gifsSrv.searchGifs(query).subscribe((resp) => {
      const gifs: IGif[] = resp.data.map((item) => ({
        id: item.id,
        titulo: item.title,
        url: item.images.original.url,
      }));
      this.imgList.set(gifs);
      console.log('__gifs encontrados: ', gifs);
    });
  }
}

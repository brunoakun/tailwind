import { Component, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { GifsService } from '../../services/gifsService';
import { IGif } from '../../interfaces/igif';

@Component({
  selector: 'app-trending',
  imports: [GifList],
  templateUrl: './trending.html',
  styleUrl: './trending.css',
})
export default class Trending {
  gifs = signal<IGif[]>([]);

  constructor(public gifsSrv: GifsService) {
    this.gifsSrv.loadTrendingGifs();
  }
}

import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { GifsService } from '../../services/gifsService';
import { IGif } from '../../interfaces/igif';
import { ScrollStateService } from '../../services/scroll-state-service';

@Component({
  selector: 'app-trending',
  // imports: [GifList],
  templateUrl: './trending.html',
  styleUrl: './trending.css',
})
export default class Trending {
  gifs = signal<IGif[]>([]);
  scrollDivRef = viewChild<ElementRef>('groupDiv');

  constructor(
    public gifsSrv: GifsService,
    public scrollStateSrv: ScrollStateService
  ) {
    this.gifsSrv.loadTrendingGifs();
  }

  ngAfterViewInit() {
    // si existe una posición de scroll guardada, restaurarla
    const scrollDiv = this.scrollDivRef()?.nativeElement;

    console.log('--> scrollDiv detected ', scrollDiv);
    if (!scrollDiv) return;
    scrollDiv.scrollTop = this.scrollStateSrv.posicionScroll();
  }

  // controlar el scroll en pantalla
  onScroll(event: any) {
    const scrollDiv = this.scrollDivRef()?.nativeElement;
    console.log('scrollDiv detected ');

    if (!scrollDiv) return;

    const scrollTop = scrollDiv.scrollTop;
    const scrollHeight = scrollDiv.scrollHeight;
    const clientHeight = scrollDiv.clientHeight;

    this.scrollStateSrv.posicionScroll.set(scrollTop);

    const estoyEnBottom = scrollTop + clientHeight >= scrollHeight - 10;

    if (estoyEnBottom) {
      console.log('¡Has llegado al final del scroll!');

      // Cargar más contenido
      this.gifsSrv.loadTrendingGifs();
    }
  }
}

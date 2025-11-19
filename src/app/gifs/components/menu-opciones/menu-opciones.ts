import { Component } from '@angular/core';
import { IOpcionesMenu } from '../../interfaces/iopciones-menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GifsService } from '../../services/gifsService';

@Component({
  selector: 'app-menu-opciones',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-opciones.html',
  styleUrl: './menu-opciones.css',
})
export class MenuOpciones {
  opciones: IOpcionesMenu[] = [
    {
      icono: 'fa-solid fa-cloud',
      titulo: 'Populares',
      subtitulo: 'Gifs Populares',
      url: 'trending',
    },
    {
      icono: 'fa-solid fa-magnifying-glass',
      titulo: 'Buscar',
      subtitulo: 'Buscar Gifs',
      url: 'search',
    },
  ];

  constructor(public gifsSrv: GifsService) {}
}

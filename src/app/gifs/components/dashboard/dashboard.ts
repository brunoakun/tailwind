import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuOpciones } from '../menu-opciones/menu-opciones';
import { MenuCabecera } from '../menu-cabecera/menu-cabecera';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, MenuCabecera, MenuOpciones],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export default class Dashboard {}

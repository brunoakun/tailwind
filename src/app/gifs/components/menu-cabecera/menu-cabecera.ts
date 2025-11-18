import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-menu-cabecera',
  imports: [],
  templateUrl: './menu-cabecera.html',
  styleUrl: './menu-cabecera.css',
})
export class MenuCabecera {
  public entorno = environment;
}

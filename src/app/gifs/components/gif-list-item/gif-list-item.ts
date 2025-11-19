import { Component, input, Input, signal } from '@angular/core';
import { IGif } from '../../interfaces/igif';

@Component({
  selector: 'app-gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.html',
  styleUrl: './gif-list-item.css',
})
export class GifListItem {
  // recibir la url del gif como señal de entrada
  gif = input.required<IGif>(); //signal<IGif
}

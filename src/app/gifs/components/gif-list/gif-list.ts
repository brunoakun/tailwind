import { Component, input, Input } from '@angular/core';
import { GifListItem } from '../gif-list-item/gif-list-item';

@Component({
  selector: 'app-gif-list',
  imports: [GifListItem],
  templateUrl: './gif-list.html',
  styleUrl: './gif-list.css',
})
export class GifList {
  // recibir un Input con la lista de gifs
  // @Input() imageUrls: string[] = [];
  imageUrls = input.required<string[]>();
}

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-shrit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shrit.component.html',
  styleUrls: ['./shrit.component.css']  // Corrected 'styleUrl' to 'styleUrls'
})
export class ShritComponent {
  tshirts = [
    {
      name: 'Camiseta Estilo Urbano 1',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/df/fc/fb/dffcfb47494771bd80aa216d571a5c40.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 2',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/4e/f0/da/4ef0dab2284b39b521add3b79be8d7de.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 3',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/ea/00/9d/ea009d1496657d1d02f024ed2de14030.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 4',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/b0/69/2e/b0692ecfe0d438f9f448d80b6f8373e9.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 5',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/49/47/6e/49476e2d86f244dd726f680fc0548c03.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 6',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/ad/2a/db/ad2adb3699aae8360f631774748c8675.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/77/dc/3d/77dc3d181d90526865a7389d9091da17.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/ec/d6/32/ecd632dcbe68d30687d479b9d0ff1734.jpg'
    },
  ];
}

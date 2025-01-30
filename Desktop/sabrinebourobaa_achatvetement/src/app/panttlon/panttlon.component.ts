import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-panttlon',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './panttlon.component.html',
  styleUrl: './panttlon.component.css'
})
export class PanttlonComponent {
  searchQuery: string = '';
  pantlon =[
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/39/13/e1/3913e11f0ccd7e5860c26148d8dbfbc9.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/83/86/61/83866176dca839bf04c607ebfe4796ea.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/e8/37/ac/e837ac05f52cf84886b01185713e52f0.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/c9/d3/80/c9d38060dafc10e784373f54ce54420d.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/5a/da/84/5ada84142f591872b2376e9e8e8902d7.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/2c/43/0f/2c430f27650d4c652d4c7d6099f721da.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/fe/de/26/fede26d75d20769c7b9475d98b0ee009.jpg'
    },
    {
      name: 'Camiseta Estilo Urbano 7',
      category: 'Casual',
      price: 29.99,
      imageUrl: 'https://i.pinimg.com/736x/76/9f/a8/769fa887ef4a05ecf08130251ef56247.jpg'
    },
];
 
get filteredTshirts() {
  return this.pantlon .filter(pantlon  => 
    pantlon .name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
    pantlon .category.toLowerCase().includes(this.searchQuery.toLowerCase())
  );
}
}
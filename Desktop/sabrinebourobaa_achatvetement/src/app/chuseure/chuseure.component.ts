import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-chuseure',
  standalone: true,
  imports: [CommonModule ,FormsModule],
  templateUrl: './chuseure.component.html',
  styleUrl: './chuseure.component.css'
})
export class ChuseureComponent {
  searchQuery: string = ''; // Holds the user's search query

  tshirts = [
    { name: 'Camiseta Estilo Urbano 1', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/57/cf/86/57cf866d8b6d0b7eb61373d3a5b2fb6b.jpg' },
    { name: 'Camiseta Estilo Urbano 2', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/6f/e0/96/6fe096a553ad31cf7934fadf9705ce1b.jpg' },
    { name: 'Camiseta Estilo Urbano 3', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/fe/e4/0d/fee40d50929aa9cee1c1857dede24297.jpg' },
    { name: 'Camiseta Estilo Urbano 1', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/9d/8c/f8/9d8cf8e050819955fecc1492e1e5f6b3.jpg' },
    { name: 'Camiseta Estilo Urbano 2', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/0b/47/fb/0b47fbd5de0926ca16ed461a28d4caf0.jpg' },
    { name: 'Camiseta Estilo Urbano 3', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/76/29/ff/7629ffc20e55e49688152cb6e474ed34.jpg' },
    { name: 'Camiseta Estilo Urbano 2', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/34/4d/a1/344da1f5dfb5eb5ed49f06d8cb1b2239.jpg' },
    { name: 'Camiseta Estilo Urbano 3', category: 'Casual', price: 29.99, imageUrl: 'https://i.pinimg.com/736x/f0/19/a6/f019a66610e4ad2389895ac7e186313a.jpg' },
  ];

  // Get filtered t-shirts based on the search query
  get filteredTshirts() {
    return this.tshirts.filter(tshirt => 
      tshirt.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      tshirt.category.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
}


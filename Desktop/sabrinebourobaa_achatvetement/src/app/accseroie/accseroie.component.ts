import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-accseroie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accseroie.component.html',
  styleUrl: './accseroie.component.css'
})
export class AccseroieComponent {

  bijoux = [
    {
      nom: 'Pendentif Angulaire',
      description: 'Un pendentif élégant avec un design géométrique moderne.',
      imageUrl: 'https://i.pinimg.com/736x/9e/46/af/9e46af96f104ad7647b3a25ef1b79df5.jpg',
      price: 29.99,
    },
    {
      nom: 'Bague Minimaliste',
      description: 'Une bague fine et discrète, parfaite pour tous les jours.',
      imageUrl: 'https://i.pinimg.com/736x/fa/d6/d0/fad6d0ff6eb142194c5b7e591b66902f.jpg',
      price: 29.99,
    },
    {
      nom: 'Bracelet en Or',
      description: 'Un bracelet chic en or pour ajouter une touche d\'élégance.',
      imageUrl: 'https://i.pinimg.com/736x/f2/b5/25/f2b525c58350a5c9dde44144c6ceba18.jpg',
      price: 29.99,
    },
    {
      nom: 'Collier Géométrique',
      description: 'Un collier moderne avec des formes géométriques élégantes.',
      price: 89.99,
      imageUrl: 'https://i.pinimg.com/736x/9a/86/97/9a86979f1bb077c5630b52bab376e13c.jpg',
      
    },
    {
      nom: 'Bague Onyx vert',
      description: 'Une bague fine et discrète, parfaite pour tous les jours.',
      imageUrl: 'https://i.pinimg.com/736x/e3/fa/77/e3fa774a9762f5950f2da1bdcc09d804.jpg',
      price: 29.99,
    },
    {
      nom: 'Bague ',
      description: 'Une bague fine et discrète, parfaite pour tous les jours.',
      imageUrl: 'https://i.pinimg.com/736x/cc/d5/ff/ccd5ff61a28073cd5d6fbfc0de50fc6a.jpg',
      price: 29.99,
    },
    {
      nom: 'Bague ',
      description: 'Une bague fine et discrète, parfaite pour tous les jours.',
      imageUrl: 'https://i.pinimg.com/736x/c5/6f/1e/c56f1ecd77219ec1ef52f08428562e61.jpg',
      price: 29.99,
    },
    {
      nom: 'Bague ',
      description: 'Une bague fine et discrète, parfaite pour tous les jours.',
      imageUrl:'https://i.pinimg.com/736x/ef/3b/f0/ef3bf0a2bdd3d0ddfa4626dd15b521a9.jpg',
      price: 29.99,
    },
  ];
  constructor() { }

  ngOnInit(): void {
}
}
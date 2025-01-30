import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-sac',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sac.component.html',
  styleUrl: './sac.component.css'
})
export class SacComponent {

  sacs = [
    {
      name: 'Sac à Main Cuir',
      category: 'Mode',
      price: 89.99,
      imageUrl: 'https://i.pinimg.com/736x/be/b1/6c/beb16cf183684bee369bdec8330c4e55.jpg'
    },
    {
      name: 'Sac de Voyage',
      category: 'Voyage',
      price: 119.99,
      imageUrl: 'https://i.pinimg.com/736x/62/2e/88/622e883961f2cb154906719dd0b5e1bc.jpg'
    },
    {
      name: 'Sac à Dos Sport',
      category: 'Sport',
      price: 59.99,
      imageUrl: 'https://i.pinimg.com/736x/40/d3/29/40d3299ffa28d952bdf303e975219daf.jpg'
    },
    {
      name: 'Sac à Dos Sport',
      category: 'Sport',
      price: 59.99,
      imageUrl: 'https://i.pinimg.com/736x/85/93/68/8593682102fbdf56892c66e2e808a8a0.jpg'
    },
    {
      name: 'Sac à Dos Sport',
      category: 'Sport',
      price: 59.99,
      imageUrl: 'https://i.pinimg.com/736x/bd/8f/08/bd8f089a3e1421382baf54fba66081b7.jpg'
    },
    {
      name: 'Sac à Dos Sport',
      category: 'Sport',
      price: 59.99,
      imageUrl: 'https://i.pinimg.com/736x/cc/0d/dd/cc0ddd7ce05563e0e058ae3a9f24c964.jpg'
    },
    {
      name: 'Sac à Main Cuir',
      category: 'Mode',
      price: 89.99,
      imageUrl: 'https://i.pinimg.com/736x/56/d2/e2/56d2e23398b40047ac09859bb132a112.jpg'
    },
    {
      name: 'Sac de Voyage',
      category: 'Voyage',
      price: 119.99,
      imageUrl: 'https://i.pinimg.com/736x/23/8e/85/238e85148aeddfeca17f477e3c28d8da.jpg'
    },
    
  ];
}

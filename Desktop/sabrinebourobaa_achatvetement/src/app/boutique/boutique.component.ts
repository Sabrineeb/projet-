import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  selector: 'app-boutique',
  standalone: true,
  imports: [CommonModule,RouterLink ,MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './boutique.component.html',
  styleUrl: './boutique.component.css'
})
export class BoutiqueComponent {

  clothes = [
    { name: 'T-Shirt', 
      category: 'Casual', 
      imageUrl: 'https://i.pinimg.com/736x/7a/ed/2a/7aed2acd3a089dd10b69a9d0dc473ac7.jpg' },
    { name: 'Jeans',
       category: 'Casual', 
       imageUrl: 'https://i.pinimg.com/736x/85/61/a7/8561a7d3322b2c4c0542f3745eb6e6cf.jpg' },
    { name: 'Jacket', 
      category: 'Outerwear', 
      imageUrl: 'https://i.pinimg.com/736x/7d/89/95/7d8995b27c85394ffdd67862ab4ddd99.jpg' },
    { name: 'Dress',
       category: 'Formal', 
       imageUrl: 'https://i.pinimg.com/736x/1c/aa/af/1caaafdc998e133a7792542b8f0f38bf.jpg' },
    { name: 'Sneakers',
       category: 'Footwear', 
       imageUrl: 'https://i.pinimg.com/736x/5e/43/13/5e43138f24c2df0151f2af1fb26249c7.jpg' },
       { name: 'T-Shirt', 
        category: 'Casual', 
        imageUrl: 'https://i.pinimg.com/736x/7f/49/ea/7f49ea4e5e8a92fd8418056efb29343f.jpg' },
        { name: 'T-Shirt', 
          category: 'Casual', 
          imageUrl: 'https://i.pinimg.com/736x/dc/5d/74/dc5d741c5ebfdd3ef89b37ac492c054b.jpg' },
          { name: 'T-Shirt', 
            category: 'Casual', 
            imageUrl: 'https://i.pinimg.com/736x/dd/82/d6/dd82d6b6656d17b479578163780fcf0b.jpg' },
            { name: 'T-Shirt', 
              category: 'Casual', 
              imageUrl: 'https://i.pinimg.com/736x/38/11/4e/38114e1492e6ab8c64d14cfd8818f3df.jpg' },
              { name: 'T-Shirt', 
                category: 'Casual', 
                imageUrl: 'https://i.pinimg.com/736x/db/4d/4b/db4d4b28ec66e2b2d763cbae1ed6c787.jpg' },
                { name: 'T-Shirt', 
                  category: 'Casual', 
                  imageUrl: 'https://i.pinimg.com/736x/29/00/d5/2900d542dfa51a318a46dd19d01d00f5.jpg' },
                  { name: 'T-Shirt', 
                    category: 'Casual', 
                    imageUrl: 'https://i.pinimg.com/736x/2d/cd/8f/2dcd8fa60789fcc5ebda1457b8481cea.jpg' },
  ];
}

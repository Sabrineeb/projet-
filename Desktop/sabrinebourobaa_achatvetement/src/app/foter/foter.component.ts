import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-foter',
  standalone: true,
  imports: [CommonModule,MatToolbarModule, MatButtonModule, MatIconModule,FormsModule],
  templateUrl: './foter.component.html',
  styleUrl: './foter.component.css'
})
export class FoterComponent {
  contact = {
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  };
  

  onSubmit() {
    console.log('Form Submitted:', this.contact);
  }

}

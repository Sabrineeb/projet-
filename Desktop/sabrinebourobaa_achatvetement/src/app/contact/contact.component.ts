import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { ContactFormService } from '../contact-form.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, FormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm = { firstName: '', lastName: '', email: '', subject: '', message: '' }; // Create a new form object
  contactFormId: number = 0; // Store the ID of the contact form to interact with
  responseMessage: string = ''; // To display success or error messages

  constructor(private contactFormService: ContactFormService) {}

  // Create a new contact form
  createContactForm() {
    this.contactFormService.createContactForm(this.contactForm).subscribe(
      (response) => {
        this.responseMessage = 'Contact form created successfully!';
        this.contactForm = { firstName: '', lastName: '', email: '', subject: '', message: '' }; // Reset form
      },
      (error) => {
        this.responseMessage = 'Error creating contact form!';
      }
    );
  }

  // Get a contact form by ID
  getContactForm() {
    this.contactFormService.getContactFormById(this.contactFormId).subscribe(
      (response) => {
        this.contactForm = response; // Populate form with the contact form data
        this.responseMessage = 'Contact form retrieved successfully!';
      },
      (error) => {
        this.responseMessage = 'Error retrieving contact form!';
      }
    );
  }

  // Update a contact form by ID
  updateContactForm() {
    this.contactFormService.updateContactForm(this.contactFormId, this.contactForm).subscribe(
      (response) => {
        this.responseMessage = 'Contact form updated successfully!';
      },
      (error) => {
        this.responseMessage = 'Error updating contact form!';
      }
    );
  }

  // Delete a contact form by ID
  deleteContactForm() {
    this.contactFormService.deleteContactForm(this.contactFormId).subscribe(
      (response) => {
        this.responseMessage = 'Contact form deleted successfully!';
      },
      (error) => {
        this.responseMessage = 'Error deleting contact form!';
      }
    );
  }}
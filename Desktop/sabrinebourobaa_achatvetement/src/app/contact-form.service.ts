import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactFormService {
  private apiUrl = 'http://localhost:8080/api/v/contactform';  // Spring Boot API endpoint

  constructor(private http: HttpClient) {}

  // Get a contact form by ID
  getContactFormById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // Create a new contact form
  createContactForm(contactForm: any): Observable<any> {
    return this.http.post(this.apiUrl, contactForm);
  }

  // Update an existing contact form by ID
  updateContactForm(id: number, contactForm: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, contactForm);
  }

  // Delete a contact form by ID
  deleteContactForm(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

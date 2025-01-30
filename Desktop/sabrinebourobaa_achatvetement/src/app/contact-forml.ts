export interface ContactForm {
    id?: number;
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
    _links?: {

      contactForm: { href: string };
    };
  
  }
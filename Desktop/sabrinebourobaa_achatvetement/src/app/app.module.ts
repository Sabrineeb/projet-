import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { AppComponent } from './app.component';
import { NavComponent } from './nav/nav.component';
import { FoterComponent } from './foter/foter.component';
import { BoutiqueComponent } from './boutique/boutique.component';
import { PanttlonComponent } from './panttlon/panttlon.component';
import { SacComponent } from './sac/sac.component';
import { ChuseureComponent } from './chuseure/chuseure.component';
import { ContactComponent } from './contact/contact.component';
import { ContactFormService } from './contact-form.service';
import { HttpClient } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    FoterComponent,
    BoutiqueComponent,
    PanttlonComponent,
    SacComponent,
    ChuseureComponent,
    ContactComponent, // Add ContactComponent here
  ],
  imports: [
    BrowserModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    // Add HttpClientModule here
    MatFormFieldModule,
    MatInputModule,
    HttpClient,
  ],
  providers: [
    ContactFormService, // Add ContactFormService here
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
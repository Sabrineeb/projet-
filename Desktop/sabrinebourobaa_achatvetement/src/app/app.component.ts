import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavComponent } from './nav/nav.component';
import { FoterComponent } from './foter/foter.component';
import { BoutiqueComponent } from './boutique/boutique.component';
import { ShritComponent } from './shrit/shrit.component';
import { PanttlonComponent } from './panttlon/panttlon.component';
import { ChuseureComponent } from './chuseure/chuseure.component';
import { ContactComponent } from './contact/contact.component';




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    NavComponent,
    FoterComponent,
    RouterModule,
    BoutiqueComponent,
    ShritComponent,
    PanttlonComponent,
    ChuseureComponent,
    ContactComponent,

    
    

  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']  // Corrected to styleUrls (plural)
})
export class AppComponent {
  title = 'sabrinebourobaa_achatvetement';
}

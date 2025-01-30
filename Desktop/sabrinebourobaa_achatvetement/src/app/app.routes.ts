import { Routes } from '@angular/router';
import { FoterComponent } from './foter/foter.component';
import { BoutiqueComponent } from './boutique/boutique.component';
import { ShritComponent } from './shrit/shrit.component';
import { PanttlonComponent } from './panttlon/panttlon.component';
import { SacComponent } from './sac/sac.component';
import { ChuseureComponent } from './chuseure/chuseure.component';
import { AccseroieComponent } from './accseroie/accseroie.component';
import { ContactComponent } from './contact/contact.component';
export const routes: Routes = [
  { path: "", component: FoterComponent },
  { path: "boutique", component: BoutiqueComponent,  },
  { path: "shrit", component: ShritComponent},
  { path: "panttlon", component: PanttlonComponent },
  { path: "sac", component: SacComponent},
  { path: "chuseure", component: ChuseureComponent},
  {path:"accsisorie",component:AccseroieComponent},
  {path:"contact",component:ContactComponent},


];

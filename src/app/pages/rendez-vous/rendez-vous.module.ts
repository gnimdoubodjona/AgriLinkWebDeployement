import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RendezVousRoutingModule } from './rendez-vous-routing.module';
import { RendezVousComponent } from './rendez-vous.component';
import { RendezVousRecuComponent } from './rendez-vous-recu/rendez-vous-recu.component';
import { MesRendezVousComponent } from './mes-rendez-vous/mes-rendez-vous.component';
import { CreerRendezVousComponent } from './creer-rendez-vous/creer-rendez-vous.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    RendezVousComponent,
    RendezVousRecuComponent,
    MesRendezVousComponent,
    CreerRendezVousComponent
  ],
  imports: [
    CommonModule,
    RendezVousRoutingModule,
    FormsModule,
    
  ]
})
export class RendezVousModule { }

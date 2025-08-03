import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RecrutementRoutingModule } from './recrutement-routing.module';
import { RecrutementComponent } from './recrutement.component';
import { ListesOffresComponent } from './listes-offres/listes-offres.component';
import { MesOffresComponent } from './mes-offres/mes-offres.component';
import { CreerOffreComponent } from './creer-offre/creer-offre.component';
import { FormsModule } from '@angular/forms';
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { PostulerOffreComponent } from './postuler-offre/postuler-offre.component';
import { TableauPostulantsComponent } from './tableau-postulants/tableau-postulants.component';
import { ReponseAuxPostulantsComponent } from './reponse-aux-postulants/reponse-aux-postulants.component';


@NgModule({
  declarations: [
    RecrutementComponent,
    ListesOffresComponent,
    MesOffresComponent,
    CreerOffreComponent,
    PostulerOffreComponent,
    TableauPostulantsComponent,
    ReponseAuxPostulantsComponent
  ],
  imports: [
    CommonModule,
    RecrutementRoutingModule,
    FormsModule,
    NgbModalModule
  ]
})
export class RecrutementModule { }

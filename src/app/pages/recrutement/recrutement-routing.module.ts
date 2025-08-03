import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecrutementComponent } from './recrutement.component';
import { CreerOffreComponent } from './creer-offre/creer-offre.component';
import { ListesOffresComponent } from './listes-offres/listes-offres.component';
import { MesOffresComponent } from './mes-offres/mes-offres.component';
import { TableauPostulantsComponent } from './tableau-postulants/tableau-postulants.component';
import { ReponseAuxPostulantsComponent } from './reponse-aux-postulants/reponse-aux-postulants.component';






const routes: Routes = [
  {
    path: 'creer-offre',
    component: CreerOffreComponent
  },

  {
    path: 'liste-offre',
    component: ListesOffresComponent
  },

  {
    path: 'mes-offres',
    component: MesOffresComponent
  },

  { 
    path: ':id/postulants', 
    component : TableauPostulantsComponent
  } ,

  { path: 'reponse_candidature', component : ReponseAuxPostulantsComponent} ,

  


];



@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecrutementRoutingModule { }

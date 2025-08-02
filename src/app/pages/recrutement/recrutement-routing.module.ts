import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecrutementComponent } from './recrutement.component';
import { CreerOffreComponent } from './creer-offre/creer-offre.component';
import { ListesOffresComponent } from './listes-offres/listes-offres.component';
import { MesOffresComponent } from './mes-offres/mes-offres.component';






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


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecrutementRoutingModule { }

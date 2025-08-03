import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConnexionUtilisateursComponent } from './connexion-utilisateurs.component';
import { ListeAutresUtilisateursComponent } from './liste-autres-utilisateurs/liste-autres-utilisateurs.component';


const routes: Routes = [
  { path: 'utilisateurs', component : ListeAutresUtilisateursComponent} , 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConnexionUtilisateursRoutingModule { }

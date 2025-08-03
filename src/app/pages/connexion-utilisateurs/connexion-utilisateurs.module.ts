import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ConnexionUtilisateursRoutingModule } from './connexion-utilisateurs-routing.module';
import { ConnexionUtilisateursComponent } from './connexion-utilisateurs.component';
import { ListeAutresUtilisateursComponent } from './liste-autres-utilisateurs/liste-autres-utilisateurs.component';
import { CompteUtilisateurComponent } from './compte-utilisateur/compte-utilisateur.component';


@NgModule({
  declarations: [
    ConnexionUtilisateursComponent,
    ListeAutresUtilisateursComponent,
    CompteUtilisateurComponent
  ],
  imports: [
    CommonModule,
    ConnexionUtilisateursRoutingModule
  ]
})
export class ConnexionUtilisateursModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RendezVousComponent } from './rendez-vous.component';
import { CreerRendezVousComponent } from './creer-rendez-vous/creer-rendez-vous.component';
import { MesRendezVousComponent } from './mes-rendez-vous/mes-rendez-vous.component';
import { RendezVousRecuComponent } from './rendez-vous-recu/rendez-vous-recu.component';



const routes: Routes = [
  { path: 'creer-rendez-vous/:uuid', component: CreerRendezVousComponent },
  { path: 'mes-rendez-vous', component: MesRendezVousComponent},
  { path: 'rendez-vous-recu', component: RendezVousRecuComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RendezVousRoutingModule { }

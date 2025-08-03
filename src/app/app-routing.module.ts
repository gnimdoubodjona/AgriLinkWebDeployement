import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';







const routes: Routes = [

  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./pages/dashboard/dashboard.module').then(m => m.DashboardModule)
      },

      {
        path: 'recrutement',
        loadChildren: () => import('./pages/recrutement/recrutement.module').then(m => m.RecrutementModule)
      },

      {
        path: 'rendezVous',
        loadChildren: () => import('./pages/rendez-vous/rendez-vous.module').then(m => m.RendezVousModule) 
        //canActivate: [AuthGuard]  // Protection activée
      },

      { 
        path: 'utilisateurs', 
        loadChildren: () => import('./pages/connexion-utilisateurs/connexion-utilisateurs.module').then(m => m.ConnexionUtilisateursModule)
        //canActivate: [AuthGuard]  // Protection activée
      }

    ]
  },


  {
    path: '',
    loadChildren: () => import('./pages/auth/auth.module').then(m => m.AuthModule)
  },


  // { path: 'pages', loadChildren: () => import('./pages/connexion-utilisateurs/connexion-utilisateurs.module').then(m => m.ConnexionUtilisateursModule) },

  // { path: 'pages', loadChildren: () => import('./pages/rendez-vous/rendez-vous.module').then(m => m.RendezVousModule) },



  { path: '**', redirectTo: '', pathMatch: 'full' }

];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

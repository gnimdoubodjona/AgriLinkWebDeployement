import { Component, OnInit } from '@angular/core';
import { ConnexionUtilisateurs, ConnexionUtilisateursRequest } from '../models/connexion-utilisateurs';
import { ConnexionUtilisateursService } from '../service/connexion-utilisateurs.service';
import { AuthService } from '../../auth/services/auth.service';
import { CloudinaryService } from '../../../services/cloudinary.service';

@Component({
  selector: 'app-liste-autres-utilisateurs',
  templateUrl: './liste-autres-utilisateurs.component.html',
  styleUrl: './liste-autres-utilisateurs.component.css'
})
export class ListeAutresUtilisateursComponent implements OnInit {
  utilisateurs: ConnexionUtilisateurs[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';
  defaultImage = '../assets/images/profile/user-3.jpg';
  currentUserEmail: string | null = null;

  constructor(private authService: AuthService,private utilisateurService: ConnexionUtilisateursService, private cloudinaryService: CloudinaryService) { }

  ngOnInit(): void {
    this.loadUtilisateurs();
    this.currentUserEmail = this.authService.getCurrentUserEmail();
  }

  loadUtilisateurs(): void {
    this.isLoading = true;
    console.log(this.utilisateurs)
    this.utilisateurService.listeUtilisateurs().subscribe({
      next: (data) => {
        this.utilisateurs = data;
        this.isLoading = false;
        console.log(this.utilisateurs);
      },

      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des utilisateurs';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  envoyerDemandeConnexion(destinataireId: string): void {
    if (!this.currentUserEmail) {
      alert('Veuillez vous connecter pour envoyer une demande');
      return;
    }

    const demande: ConnexionUtilisateursRequest = {
      trackingId: destinataireId, // ou générer un nouveau string si nécessaire
      statutDemande: 'PENDING', // ou autre statut initial selon votre logique
      datedemande: new Date().toISOString().split('T')[0], // date du jour au format YYYY-MM-DD
      dateReponse: '', // ou une chaîne vide selon ce que votre backend attend
      destinataireEmail: this.currentUserEmail
    };

    console.log('Données envoyées au backend:', JSON.stringify(demande, null, 2));

    this.utilisateurService.envoyerDemande(demande).subscribe({
      next: (response) => {
        alert('Demande de connexion envoyée avec succès');
        // Vous pouvez mettre à jour l'UI ici si nécessaire
      },
      error: (err) => {
        console.error('Erreur lors de l\'envoi de la demande', err);
        alert('Erreur lors de l\'envoi de la demande');
      }
    });
  }

  formatRole(role: string): string {
    return role ? role.replace('ROLE_', '') : 'Aucun rôle';
  }

  // Ajoutez cette méthode
  shouldShowRdvButton(role: string): boolean {
    return role === 'ROLE_VETERINAIRE';
  }



}

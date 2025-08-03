import { Component, OnInit } from '@angular/core';
import { PostulerResponse } from '../models/recrutement-response';
import { RecrutementService } from '../service/recrutement.service';
import { ActivatedRoute } from '@angular/router';
import { CloudinaryService } from '../../../services/cloudinary.service';

@Component({
  selector: 'app-tableau-postulants',
  templateUrl: './tableau-postulants.component.html',
  styleUrl: './tableau-postulants.component.css'
})


export class TableauPostulantsComponent implements OnInit {
  postulants: PostulerResponse[] = [];
  isLoading = true;
  errorMessage = '';
  recrutementId!: string; // Assurez-vous que string est correctement importé/défini
  selectedTrackingId!: string;
  etatSelectionne: string = '';
  motif: string = '';

  constructor(
    private recrutementService: RecrutementService,
    private route: ActivatedRoute,
    private cloudinaryService: CloudinaryService
  ) { }

  ngOnInit(): void {
    // D'abord récupérer l'ID depuis l'URL
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.recrutementId = id as string; // Conversion en string si nécessaire
      this.loadPostulants();
    } else {
      this.errorMessage = 'ID de recrutement non trouvé';
      this.isLoading = false;
    }
  }


  downloadCv(cvUrl: string, nom: string) {
    const fileName = `CV_${nom}_${new Date().getTime()}.pdf`;
    this.cloudinaryService.downloadFile(cvUrl, fileName)
      .catch(error => {
        console.error(error);
        this.errorMessage = 'Erreur lors du téléchargement';
      });
  }

  loadPostulants(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.recrutementService.getPostulationsByOffre(this.recrutementId).subscribe({
      next: (data) => {
        console.log('Données reçues:', data);
        this.postulants = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des postulants';
        this.isLoading = false;
        console.error(err);
      }
    });
  }


  ouvrirModal(postulant: PostulerResponse, etat: 'ACCEPTER' | 'REFUSER') {
    console.log('📌 Données du postulant :', postulant);
    this.selectedTrackingId = postulant.trackingId;

    this.etatSelectionne = etat;
    this.motif = '';
  }


  envoyerReponse() {
    if (!this.selectedTrackingId) {
        this.errorMessage = "Aucun postulant sélectionné";
        return;
    }

    const requestData = {
        postulantTrackingId: this.selectedTrackingId,
        motif: this.motif
    };

    const serviceCall = this.etatSelectionne === 'ACCEPTER'
        ? this.recrutementService.accepterPostulant(this.selectedTrackingId, this.motif)
        : this.recrutementService.refuserPostulant(this.selectedTrackingId, this.motif);

    serviceCall.subscribe({
        next: (updatedPostulant) => {
            // Fermer le modal
            document.getElementById('closeModalButton')?.click();
            
            // Recharger les données
            this.loadPostulants();
            console.log("tout marche")
        },
        error: (err) => {
            this.errorMessage = err.error?.message || 
                (err.status === 403 ? "Action non autorisée" : "Erreur lors de la mise à jour");
            console.error(err);
        }
    });
}


  // getEtatText(etat: string): string {
  //   const etats: Record<string, string> = {
  //     'EN_ATTENTE': 'En attente',
  //     'ACCEPTER': 'Accepté',
  //     'REFUSER': 'Refusé'
  //   };
  //   return etats[etat] || etat;
  // }
  getEtatText(etat: string | null): string {
    const etats: Record<string, string> = {
      'EN_ATTENTE': 'En attente',
      'ACCEPTER': 'Accepté',
      'REFUSER': 'Refusé'
    };
    
    // Gère explicitement le cas null/undefined
    return etat ? (etats[etat] || etat) : 'En attente';
  }

  

  formatRole(role: string): string {
    return role ? role.replace('ROLE_', '') : 'Aucun rôle';
  }

}



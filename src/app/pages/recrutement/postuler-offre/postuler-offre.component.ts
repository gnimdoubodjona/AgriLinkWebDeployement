import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { RecrutementResponse } from '../models/recrutement-response';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CloudinaryService } from '../../../services/cloudinary.service';
import { RecrutementService } from '../service/recrutement.service';

@Component({
  selector: 'app-postuler-offre',
  templateUrl: './postuler-offre.component.html',
  styleUrl: './postuler-offre.component.css'
})
export class PostulerOffreComponent {
  isAccordionOpen = true;
  selectedOffre: RecrutementResponse | null = null;
  selectedFile: File | null = null;
  isUploading = false;
  errorMessage: string | null = null;
  candidatInfo = {
    nom: '',
    email: '',
    telephone: ''
  };
  registerData = {
    cvUrl: ''
  }


  constructor(public activeModal: NgbActiveModal, private cloudinaryService: CloudinaryService, private postuler: RecrutementService) { }

  closeModal() {
    this.activeModal.dismiss();
  }

  accept() {
    this.activeModal.close('accepted')
  }
 
  toggleAccordion() {
    this.isAccordionOpen = !this.isAccordionOpen;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      //vérification de la taille et du type
      if (file.size > 2 * 1024 * 1024) {
        alert('Ficher trop volumineux (max 2MB)');
        return;
      }

      this.selectedFile = file;
    }
  }

  async uploadCv() {
    if (!this.selectedFile) return;

    this.isUploading = true;

    try {
      this.registerData.cvUrl = await this.cloudinaryService.uploadCv(this.selectedFile);
      alert('Cv uploadée avec succès! ');
    } catch (error) {
      alert('Echec de l\'upload : ' + (error as Error).message);
    } finally {
      this.isUploading = false;
    }
  }

  async onSubmit() {
    // Vérifier si une offre est sélectionnée
    if (!this.selectedOffre) {
      this.errorMessage = 'Aucune offre sélectionnée';
      alert('Aucune offre sélectionnée');
      return;
    }

    // Vérifier si un fichier est sélectionné
    if (!this.selectedFile) {
      this.errorMessage = 'Veuillez sélectionner un CV';
      alert('Veuillez sélectionner un CV');
      return;
    }

    this.isUploading = true;

    try {
      // 1. Upload du fichier
      this.registerData.cvUrl = await this.cloudinaryService.uploadCv(this.selectedFile);
      
      // 2. Envoi au backend
      await this.postuler.postulerOffre(
        this.selectedOffre.trackingId as string,
        this.registerData.cvUrl
      ).toPromise();
      //si la postulation marche bien confirmer que c'est passer
      //this.postuler.addPostulation(this.selectedOffre.trackingId);
      this.activeModal.close('success');

      //alert('Postulation réussie !');

      Swal.fire({
        title: 'Postulation réussie',
        text: 'Postulation envoyée avec succès',
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#38b000', // Ajoutez cette ligne
        buttonsStyling: true // Gardez le style par défaut mais avec votre couleur
      }).then(() => {
        // Votre code après confirmation
      });
      
      
    } catch (error) {
      console.error('Détails de l\'erreur:', error);
      this.errorMessage = 'Erreur lors de la postulation';
      alert('Erreur lors de la postulation');
    } finally {
      this.isUploading = false;
    }
  }

}


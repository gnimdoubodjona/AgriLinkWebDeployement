import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { RecrutementService } from '../service/recrutement.service';
import { Router } from '@angular/router';
import { CloudinaryService } from '../../../services/cloudinary.service';

@Component({
  selector: 'app-creer-offre',
  templateUrl: './creer-offre.component.html',
  styleUrl: './creer-offre.component.css'
})
export class CreerOffreComponent {

  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  isUploading = false;

  registerData = {
    titreDuPoste: '',
    lieuDAffectation: '',
    missionsPrincipales: '',
    profilRechercher: '',
    dateLimiteDepot: '',
    commentPostuler: '',
    imageUrl: '',
    //champs pour les checkboxes
    postuler: {
      parEmail: false,
      parTel: false,
      parCv: false,
    },
    emailValue: '', //valeur si email coché
    telValue: '', //valeur si numero coché

  }

  constructor(private recrutement: RecrutementService, private router: Router, private cloudinaryService: CloudinaryService) { }

  private isFormInvalid(): boolean {
    // Validation des champs obligatoires de base
    const requiredFieldsValid =
      this.registerData.titreDuPoste?.trim() &&
      this.registerData.missionsPrincipales?.trim() &&
      this.registerData.profilRechercher?.trim() &&
      this.registerData.dateLimiteDepot;

    // Validation minimum des méthodes de postulation
    const atLeastOneMethodSelected =
      this.registerData.postuler.parEmail ||
      this.registerData.postuler.parTel ||
      this.registerData.postuler.parCv;

    return !requiredFieldsValid || !atLeastOneMethodSelected;
  }


  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Vérification taille et type
      if (file.size > 2 * 1024 * 1024) {
        alert('Votre fichier est trop volumineux (max 2MB)');
        return;
      }

      this.selectedFile = file;

      // Prévisualisation
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  async uploadImage() {
    if (!this.selectedFile) return;

    this.isUploading = true;

    try {
      this.registerData.imageUrl = await this.cloudinaryService.uploadImage(this.selectedFile);
      alert('Image uploadée avec succès!');
    } catch (error) {
      alert('Échec de l\'upload: ' + (error as Error).message);
    } finally {
      this.isUploading = false;
    }
  }


  private resetForm() {
    // Réinitialisation des données du formulaire
    this.registerData = {
      titreDuPoste: '',
      lieuDAffectation: '',
      missionsPrincipales: '',
      profilRechercher: '',
      commentPostuler: '',
      imageUrl: '',
      dateLimiteDepot: '',
      postuler: {
        parEmail: false,
        parTel: false,
        parCv: false
      },
      emailValue: '',
      telValue: ''
    };

    // Réinitialisation des états d'upload
    this.selectedFile = null;
    this.imagePreview = null;
    this.isUploading = false;

    // Réinitialisation manuelle de l'input fichier (nécessaire pour le DOM)
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }


  async onSubmit() {
    if (this.isFormInvalid()) return;

    // 1. Upload de l'image d'abord (si elle existe)
    if (this.selectedFile) {
      this.isUploading = true;
      try {
        this.registerData.imageUrl = await this.cloudinaryService.uploadImage(this.selectedFile);
      } catch (error) {
        alert('Échec de l\'upload de l\'image: ' + (error as Error).message);
        this.isUploading = false;
        return;
      } finally {
        this.isUploading = false;
      }
    }

    // 2. Préparation des méthodes de postulation
    const methods = [];
    if (this.registerData.postuler.parEmail) methods.push('email: ' + this.registerData.emailValue);
    if (this.registerData.postuler.parTel) methods.push('tel: ' + this.registerData.telValue);
    if (this.registerData.postuler.parCv) methods.push('cv');
    this.registerData.commentPostuler = methods.join(',');

    // 3. Construction du FormData
    const payload = {

      dateLimiteDepot: this.registerData.dateLimiteDepot,
      isEnCours: true,
      imageUrl: this.registerData.imageUrl || null,
      detailRecrutementRequest: {
        titreDuPoste: this.registerData.titreDuPoste,
        lieuDAffectation: this.registerData.lieuDAffectation,
        missionsPrincipales: this.registerData.missionsPrincipales,
        profilRechercher: this.registerData.profilRechercher,
        commentPostuler: this.registerData.commentPostuler,
        recrutementAssocie: null,
      }
    };

    console.log("Payload JSON envoyé :", JSON.stringify(payload, null, 2));


    this.recrutement.creerRecrutement(payload).subscribe({
      next: () => {
        Swal.fire({
          title: 'Opération réussie',
          text: 'Offre créee avec succès',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#38b000', // Ajoutez cette ligne
          buttonsStyling: true
        }).then(() => {
          //this.router.navigate(['/dashboard']);
        });
        this.resetForm();
      },
      error: (error) => {
        console.error('Détails de l\'erreur:', error);
        if (error.status === 403) {
          alert('Accès refusé - Vérifiez vos permissions');
        } else {
          alert('Erreur technique');
        }
      }
    });
  }
}


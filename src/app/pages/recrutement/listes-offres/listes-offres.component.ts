import { Component, OnInit } from '@angular/core';
import { RecrutementResponse } from '../models/recrutement-response';
import { RecrutementService } from '../service/recrutement.service';
import { CloudinaryService } from '../../../services/cloudinary.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PostulerOffreComponent } from '../postuler-offre/postuler-offre.component';

@Component({
  selector: 'app-listes-offres',
  templateUrl: './listes-offres.component.html',
  styleUrl: './listes-offres.component.css'
})
export class ListesOffresComponent implements OnInit{
  imagePreview : string | ArrayBuffer | null = null;
  isUploading = false;
  selectedOffre: any;
  allOffres : RecrutementResponse[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 6;
  postulationStatus : { [key : string]: boolean } = {}; //propriété pour stocker les états

  constructor(private recrutementService : RecrutementService, private cloudinaryService : CloudinaryService, private modalService : NgbModal){ }
  
  openModalDetails(offre: RecrutementResponse){
    this.selectedOffre = offre;
  }


  openModal(offre: RecrutementResponse){
    this.selectedOffre = offre;
    
    // Vérifier si commentPostuler existe
    if (!offre.detailRecrutementResponse.commentPostuler) {
      alert('Aucune méthode de postulation spécifiée pour cette offre.');
      return;
    }
    
    // Extraire les méthodes de postulations
    const methods = offre.detailRecrutementResponse.commentPostuler.split(',').map(m => m.trim().toLowerCase());
    
    // Vérifier si CV est requis (pour ouvrir le modal)
    const hasCv = methods.some(method => method.includes('cv'));
    const hasEmail = methods.some(method => method.includes('email'));
    const hasTel = methods.some(method => method.includes('tel'));
    
    if (hasCv) {
      // Ouverture du modal pour upload de CV
      const modalRef = this.modalService.open(PostulerOffreComponent, {size : 'lg'});
      // Passer l'offre sélectionnée au modal si nécessaire
      modalRef.componentInstance.selectedOffre = offre;
    } else {
      // Méthode qui va contenir les instructions d'affichages en cas de email seul ou numero seul
      this.showContactInstructions(methods);
    }
  }

  private showContactInstructions(methods: string[]){
    let message = 'Postulez via :\n';

    methods.forEach(method => {
      const trimmedMethod = method.trim();
      if (trimmedMethod.includes('email')) {
        const emailPart = trimmedMethod.split(':');
        if (emailPart.length > 1) {
          message += `- Email: ${emailPart[1].trim()} \n`;
        } else {
          message += `- Email: Veuillez contacter l'employeur \n`;
        }
      } else if (trimmedMethod.includes('tel')) {
        const telPart = trimmedMethod.split(':');
        if (telPart.length > 1) {
          message += `- Téléphone: ${telPart[1].trim()} \n`;
        } else {
          message += `- Téléphone: Veuillez contacter l'employeur \n`;
        }
      }
    });
    
    alert(message);
  }

  hasPostulated(trackingId: string): boolean {
    return this.postulationStatus[trackingId] || false;
  }

  loadOffres() {
    this.recrutementService.getAllRecrutements().subscribe(offres => {
      this.allOffres = offres;
      // Vérifier les postulations pour chaque offre
      offres.forEach(offre => {
        this.recrutementService.checkIfApplied(offre.trackingId).subscribe({
          next: (hasPostulated) => {
            this.postulationStatus[offre.trackingId] = hasPostulated;
          },
          error: (err) => {
            console.error('Erreur lors de la vérification de postulation:', err);
            this.postulationStatus[offre.trackingId] = false;
          }
        });
      });
    });
  }

  ngOnInit(): void {
    this.loadOffres();
  }

  get startIndex(): number {
    return (this.currentPage - 1) * this.itemsPerPage;
  }

  get endIndex(): number {
    return this.startIndex + this.itemsPerPage;
  }

  nextPage(): void {
    if (this.endIndex < this.allOffres.length) {
      this.currentPage++;
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }


  getPostulationMethods(offre: RecrutementResponse): {type: string, value: string}[] {
    const methods = [];
    const commentPostuler = offre.detailRecrutementResponse.commentPostuler.toLowerCase();
  
    // Vérifier quelles méthodes sont autorisées
    const requiresEmail = commentPostuler.includes('email');
    const requiresTel = commentPostuler.includes('tel');
    const requiresCv = commentPostuler.includes('cv');
  
    // Ajouter les méthodes avec les vraies valeurs
    if (requiresEmail) {
      methods.push({
        type: 'email',
        value: offre.utilisateurProfilResponse.email || 'Veuillez contacter l\'employeur'
      });
    }
  
    if (requiresTel) {
      methods.push({
        type: 'tel',
        value: offre.utilisateurProfilResponse.telephone || 'Veuillez contacter l\'employeur'
      });
    }
  
    if (requiresCv) {
      methods.push({
        type: 'cv',
        value: ''
      });
    }
  
    return methods;
  }

}


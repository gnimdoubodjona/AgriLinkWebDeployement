import { Component, OnInit } from '@angular/core';
import { RecrutementResponse } from '../models/recrutement-response';
import { RecrutementService } from '../service/recrutement.service';

@Component({
  selector: 'app-mes-offres',
  templateUrl: './mes-offres.component.html',
  styleUrl: './mes-offres.component.css'
})




export class MesOffresComponent implements OnInit{
  recrutements: RecrutementResponse[] = [];
  isLoading = true;
  errorMessage = '';
  currentPage: number = 1;
  itemsPerPage: number = 6;
  selectedOffre : any;
  

  constructor(private recrutementService: RecrutementService) { }

  ngOnInit(): void {
    this.loadMesRecrutements();
  }

  openModalDetails(offre: RecrutementResponse){
    this.selectedOffre = offre;
  }

  loadMesRecrutements(): void {
    this.isLoading = true;
    this.recrutementService.getMesRecrutements().subscribe({
      next: (data) => {
        this.recrutements = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement de vos recrutements';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  get startIndex(): number {
    return (this.currentPage - 1) * this.itemsPerPage;
  }

  get endIndex(): number {
    return this.startIndex + this.itemsPerPage;
  }

  nextPage(): void {
    if (this.endIndex < this.recrutements.length) {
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

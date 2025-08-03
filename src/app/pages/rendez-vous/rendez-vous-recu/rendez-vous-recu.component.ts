import { Component, OnInit } from '@angular/core';
import { RendezVousReceptionResponse } from '../models/rendez-vous';
import { RendezVousService } from '../service/rendez-vous.service';


@Component({
  selector: 'app-rendez-vous-recu',
  templateUrl: './rendez-vous-recu.component.html',
  styleUrl: './rendez-vous-recu.component.css'
})
export class RendezVousRecuComponent  {
  // rendezVousRecus: RendezVousReceptionResponse[] = [];
  // loading: boolean = true;

  // selectedRdvId: string | null = null;
  // etatReponse: string = '';
  // messageReponse: string = '';

  // constructor(private rendezVousService: RendezVousService) {}

  // ngOnInit(): void {
  //   this.chargerRendezVousRecus();
  // }

  // chargerRendezVousRecus(): void {
  //   this.rendezVousService.rendezVousQueJAiRecu().subscribe({
  //     next: (data) => {
  //       this.rendezVousRecus = data;
  //       this.loading = false;
  //     },
  //     error: (err) => {
  //       console.error('Erreur lors du chargement des rendez-vous reçus :', err);
  //       this.loading = false;
  //     }
  //   });
  // }

  // ouvrirModalReponse(id: string) {
  //   this.selectedRdvId = id;
  //   this.etatReponse = '';
  //   this.messageReponse = '';
  //   const modal = new Modal(document.getElementById('modalReponse')!);
  //   modal.show();
  // }

  // envoyerReponse() {
  //   if (!this.selectedRdvId || !this.etatReponse) return;

  //   this.rendezVousService.reponseRendezVous(this.selectedRdvId, {
  //     etat: this.etatReponse,
  //     message: this.messageReponse
  //   }).subscribe({
  //     next: () => {
  //       const modal = Modal.getInstance(document.getElementById('modalReponse')!)!;
  //       modal.hide();
  //       this.chargerRendezVousRecus(); // refresh la liste
  //     },
  //     error: (err) => console.error("Erreur lors de l'envoi de la réponse :", err)
  //   });
  // }
}
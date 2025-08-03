import { Component, OnInit } from '@angular/core';
import { RendezVousService } from '../service/rendez-vous.service';
import { RendezVousQueJAiEnvoye } from '../models/rendez-vous';

@Component({
  selector: 'app-mes-rendez-vous',
  templateUrl: './mes-rendez-vous.component.html',
  styleUrl: './mes-rendez-vous.component.css'
})
export class MesRendezVousComponent implements OnInit{

  rendezVousList: RendezVousQueJAiEnvoye[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(private rendezVousService: RendezVousService) {}

  ngOnInit(): void {
    this.rendezVousService.rendezVousQueJAICreer().subscribe({
      next: (data) => {
        this.rendezVousList = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des rendez-vous';
        this.isLoading = false;
        console.error(err);
      },
    });
  }
}

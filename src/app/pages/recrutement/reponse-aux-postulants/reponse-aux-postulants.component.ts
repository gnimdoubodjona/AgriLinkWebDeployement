import { Component, OnInit } from '@angular/core';
import { ReponseAuxPostulants } from '../models/recrutement-response';
import { RecrutementService } from '../service/recrutement.service';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-reponse-aux-postulants',
  templateUrl: './reponse-aux-postulants.component.html',
  styleUrl: './reponse-aux-postulants.component.css'
})

export class ReponseAuxPostulantsComponent implements OnInit{
  reponse : ReponseAuxPostulants[] = [];
  isLoading = true;
  errorMessage = '';
  postulantEmail = '';

  constructor (private recrutementService : RecrutementService, private authService : AuthService){}

  ngOnInit(): void {
    const postulantEmail = this.authService.getCurrentUserId(); // récupère le vrai ID depuis le token
    console.log("ID utilisateur connecté :", postulantEmail);
  
    if (!postulantEmail) {
      this.errorMessage = "Utilisateur non connecté.";
      this.isLoading = false;
      return;
    }
  
    this.postulantEmail = postulantEmail; // fixe l'ID
    this.loadReponses();   // lance le chargement
  }
  

  loadReponses(): void {
    if (!this.postulantEmail) {
      this.errorMessage = "Email du postulant manquant.";
      this.isLoading = false;
      return;
    }
  
    this.isLoading = true;
  
    this.recrutementService.getReponsePostulation(this.postulantEmail).subscribe({
      next: (data) => {
        this.reponse = data;
        this.isLoading = false;
        console.log(this.reponse);
      },
      error: (err) => {
        this.errorMessage =
          "Erreur lors du chargement des réponses pour l'utilisateur connecté";
        this.isLoading = false;
        console.error(err);
      },
    });
  }


  


}

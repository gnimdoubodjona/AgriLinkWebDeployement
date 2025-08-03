import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { RendezVousService } from '../service/rendez-vous.service';
import { RendezVous } from '../models/rendez-vous';

@Component({
  selector: 'app-creer-rendez-vous',
  templateUrl: './creer-rendez-vous.component.html',
  styleUrl: './creer-rendez-vous.component.css'
})
export class CreerRendezVousComponent implements OnInit{

  rendezVous: RendezVous = {
    etat: 'EN_ATTENTE', // facultatif ou rempli côté serveur
    dateRdv: '',
    heure: '',
    reponseAssocie: 'null',
    motif: '',
    utilisateurReceveurUUID: '' 
  };

  constructor(
    private rendezVousService: RendezVousService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Récupère l'UUID depuis l'URL s'il est passé comme paramètre (ex: /rendezvous/:uuid)
    const uuid = this.route.snapshot.paramMap.get('uuid');
    if (uuid) {
      this.rendezVous.utilisateurReceveurUUID = uuid;
    }
  }

  onSubmit(): void {
    console.log("Données envoyées :", this.rendezVous);
    this.rendezVousService.creerRendezvous(this.rendezVous).subscribe({
      next: (res) => {
        console.log("Rendez-vous créé avec succès :", res);
        
        Swal.fire({
          title: 'Opération réussie',
          text: 'Votre à été envoyer avec succès',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#38b000', // Ajoutez cette ligne
          buttonsStyling: true
        }).then(() => {
        });
      },
      error: (err) => {
        console.error("Erreur lors de la création :", err);
        alert("Une erreur s’est produite lors de la soumission.");
      }
    });
  }
}


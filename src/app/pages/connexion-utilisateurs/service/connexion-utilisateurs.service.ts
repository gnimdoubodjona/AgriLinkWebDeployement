import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ConnexionUtilisateurs, ConnexionUtilisateursRequest, UtilisateurProfilRequest, UtilisateurProfilResponse } from '../models/connexion-utilisateurs';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class ConnexionUtilisateursService {
  private apiUrl = environment.BaseUrl;

  constructor(private http: HttpClient) { }

  listeUtilisateurs(): Observable<ConnexionUtilisateurs[]> {
    return this.http.get<ConnexionUtilisateurs[]>(`${this.apiUrl}/UtilisateurProfil/all`,
      { headers: { 'Content-Type': 'application/json' } }
    );
  }


  envoyerDemande(demande: ConnexionUtilisateursRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/connexion_utilisateur`, demande);
  }


  // Récupérer le profil de l'utilisateur connecté
  getCurrentProfil(): Observable<UtilisateurProfilResponse> {
    return this.http.get<UtilisateurProfilResponse>(`${this.apiUrl}/UtilisateurProfil/only`);
  }

  // Mettre à jour le profil
  updateProfil(id: string, data: UtilisateurProfilRequest): Observable<UtilisateurProfilResponse> {
    return this.http.put<UtilisateurProfilResponse>(`${this.apiUrl}/UtilisateurProfil/update/${id}`, data);
  }


}


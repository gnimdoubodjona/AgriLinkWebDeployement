import { Injectable } from '@angular/core';
import { PostulerResponse, RecrutementResponse, ReponseAuxPostulants, ReponsePostulant } from '../models/recrutement-response';

import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class RecrutementService {

  private apiUrl = environment.BaseUrl;


  constructor(private http: HttpClient) { }

  creerRecrutement(payload: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/recrutement`, payload, {
      headers: { 'Content-Type': 'application/json' }
    });
  }


  checkIfApplied(recrutementId: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/recrutement/has-postulated/${recrutementId}`,);
  }

  postulerOffre(recrutementTrackingId: string, cvUrl: string): Observable<PostulerResponse> {
    const body = {
      recrutementTrackingId,
      etat: "EN_ATTENTE",
      listeFichier: {
        "CV": cvUrl
      }
    };
    return this.http.post<PostulerResponse>(
      `${this.apiUrl}/postulant`, body,
      {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' })
      }
    );
  }

  getAllRecrutements(): Observable<RecrutementResponse[]> {
    return this.http.get<RecrutementResponse[]>(`${this.apiUrl}/recrutement/all`);
  }

  // Récupérer les offres de l'utilisateur connecté
  getUserRecrutements(userId: string): Observable<RecrutementResponse[]> {
    return this.http.get<RecrutementResponse[]>(`${this.apiUrl}/user/${userId}`);
  }

  repondrePostulation(reponse: ReponsePostulant): Observable<any> {
    const backendFormat = {
      postulantTrackingId: reponse.trackingId, // Adaptation du nom
      etat: reponse.etat,
      motif: reponse.motif
    };

    return this.http.post<any>(
      `${this.apiUrl}/reponse`,
      backendFormat,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  // Supprimer une offre
  deleteRecrutement(id: string): Observable<string> {
    return this.http.delete<string>(`${this.apiUrl}/delete/${id}`);
  }

  getAllPostulations(): Observable<PostulerResponse[]> {
    return this.http.get<PostulerResponse[]>(`${this.apiUrl}/postulant/all`);
  }

  getPostulationsByOffre(recrutementId: string): Observable<PostulerResponse[]> {
    return this.http.get<PostulerResponse[]>(`${this.apiUrl}/postulant/all/postulant/recrutement/${recrutementId}`);
  }

  // Récupère les recrutements de l'utilisateur connecté
  getMesRecrutements(): Observable<RecrutementResponse[]> {
    console.log('CURRENT TOKEN:', localStorage.getItem('token'));
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    return this.http.get<RecrutementResponse[]>(`${this.apiUrl}/recrutement/utilisateur/mes-recrutements`, {headers});
  }

  

  //recupérer les reponses d'un utilisateur
  getReponsePostulation(postulantEmail: string): Observable<ReponseAuxPostulants[]> {
    return this.http.get<ReponseAuxPostulants[]>(
      `${this.apiUrl}/reponse/only?email=${postulantEmail}`,
    );
  }


  // Nouvelle méthode pour accepter
  accepterPostulant(postulantTrackingId: string, motif: string): Observable<PostulerResponse> {
    return this.http.post<PostulerResponse>(
      `${this.apiUrl}/reponse/accepter`,
      { postulantTrackingId, motif }
    );
  }

  // Nouvelle méthode pour refuser
  refuserPostulant(postulantTrackingId: string, motif: string): Observable<PostulerResponse> {
    return this.http.post<PostulerResponse>(
      `${this.apiUrl}/reponse/refuser`,
      { postulantTrackingId, motif }
    );
  }

  
}

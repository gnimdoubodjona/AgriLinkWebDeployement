import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RendezVous, RendezVousQueJAiEnvoye, RendezVousReceptionResponse } from '../models/rendez-vous';

@Injectable({
  providedIn: 'root'
})


export class RendezVousService {

  private apiUrl = environment.BaseUrl;

  constructor(private http: HttpClient) { }

  creerRendezvous(rendezVous: RendezVous): Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/rendezVous`, rendezVous);
  }

  rendezVousQueJAICreer():Observable<RendezVousQueJAiEnvoye[]>{
    return this.http.get<RendezVousQueJAiEnvoye[]>(`${this.apiUrl}/rendezVous/send`);
  }

  rendezVousQueJAiRecu(): Observable<RendezVousReceptionResponse[]>{
    return this.http.get<RendezVousReceptionResponse[]>(`${this.apiUrl}/rendezVous/receive`);
  
  }

  reponseRendezVous(id: string, body: { etat: string; message: string }): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/rendezVous/updateEtat/${id}`, body);
  }
  



}

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UtilisateurProfilResponse } from '../models/utilisateur-profil';
import { environment } from '../../../../environments/environment';
import { tap } from 'rxjs/operators'; 

@Injectable({
  providedIn: 'root'
})



export class AuthService {

  //private apiUrl = 'http://localhost:8090/api/v1/auth/login';
  //private apiUrl = 'http://localhost:8090/api/v1';
  private apiUrl = environment.BaseUrl;

  constructor(private http: HttpClient) { }

  login(email:string, password:string){
    const body = {email, password};
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    //return this.http.post<any>(this.apiUrl, body);
    return this.http.post<any>(`${this.apiUrl}/auth/login` , body, { headers });
  }

  //   const body = { email, password };
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    
  //   return this.http.post<any>(`${this.apiUrl}/auth/login`, body, { headers })
  //     .pipe(
  //       tap((response) => {
  //         // Stocker le token reçu du backend
  //         if (response && response.token) {
  //           localStorage.setItem('token', response.token);
  //           console.log('Token stocké avec succès');
  //         } else {
  //           console.error('Pas de token dans la réponse:', response);
  //         }
  //       })
  //     );
  // }

  //recupérer le role dans le select
  
  role(){
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    return this.http.get<any>(`${this.apiUrl}/role/all`, { headers });
  }


  //email, role, nom , prenoms, mot_de_passe 
  register(email:string, role:string, nom: string, prenoms:string, mot_de_passe:string){
    const body = {email, role, nom, prenoms, mot_de_passe};
    const headers = new HttpHeaders({'Content-Type': 'application/json'});
    return this.http.post<any>(`${this.apiUrl}/auth/register`, body);
  }

  updateUtilisateurProfil(id: string, profilData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/UtilisateurProfil/update/${id}`, profilData);
  }

  getMonProfil(): Observable<UtilisateurProfilResponse> {
    return this.http.get<UtilisateurProfilResponse>(`${this.apiUrl}/only`);
  }

  
  

  getCurrentUserId(): string | null{
    const token = localStorage.getItem('token');
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Vérifie la structure de ton token JWT
      console.log('Token payload:', payload);
      return payload.sub || null; // Adapte selon ton token
    } catch (e) {
      console.error('Error decoding token', e);
      return "erreur lors de la recupération de l'email bro";
    }
  }


  // Dans votre AuthService ou directement dans le composant
getCurrentUserEmail(): string | null {
  const token = localStorage.getItem('token');
  if (!token) {
      console.warn('Aucun token trouvé dans le localStorage');
      return null;
  }
  
  try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      // Debug: Vérifiez la structure de votre token
      console.log('Contenu du token décodé:', payload);
      
      // Adaptez cette ligne selon la structure réelle de votre token
      return payload.email || payload.sub || null;
  } catch (e) {
      console.error('Erreur lors du décodage du token:', e);
      return null; // Ou une valeur par défaut si préféré
  }
}




}
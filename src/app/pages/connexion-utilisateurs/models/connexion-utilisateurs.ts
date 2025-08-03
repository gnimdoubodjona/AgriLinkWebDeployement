

export interface ConnexionUtilisateurs {
    trackingId: string; // le tracking de l'utilisateur
    email: string;
    nom: string;
    prenoms: string;
    telephone: string;
    description: string;
    adresse: string;
    imageProfil: string;
    role: string;

}

export interface ConnexionUtilisateursRequest {
    trackingId: string;
    statutDemande: string;
    datedemande: string;
    dateReponse: string;
    destinataireEmail: string;
}

export interface UtilisateurProfilRequest {
    imageProfil: string;         // Base64 ou URL selon usage
    password: string;
    email: string;
    nom: string;
    prenoms: string;
    telephone: string;
    description: string;
    adresse: string;
  }      
  export interface UtilisateurProfilResponse {
    trackingId: string;          // string (string)
    email: string;
    nom: string;
    prenoms: string;
    telephone: string;
    description: string;
    adresse: string;
    imageProfil: string;         // URL de l'image de profil
    role: string;                // ou string[] si plusieurs rôles
  }
  
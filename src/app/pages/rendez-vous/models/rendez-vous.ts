

export interface RendezVous {
    etat: string | null;
    dateRdv: string;
    heure : string;
    reponseAssocie: string | null;
    motif: string;
    utilisateurReceveurUUID: string;
}

export interface RendezVousQueJAiEnvoye {
    trackingId: string;
    etat : string;
    dateRdv : string;
    heure : string;
    reponseAssocie: string;
    motif : string;
    dateAjout : string;
    utilisateurReceveur: {
        email: string;
        nom: string;
        prenoms: string;
    };
}

export interface RendezVousReceptionResponse {
    trackingId : string;
    etat : string;
    dateRdv : string;
    heure : string;
    reponseAssocie: string;
    motif : string;
    dateAjout : string;
    utilisateurEnvoyeur: {
        email: string;
        nom: string;
        prenoms: string;
    };
}

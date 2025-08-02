


export interface DetailRecrutementResponse {
    trackingId: string;
    titreDuPoste: string;
    lieuDAffectation: string;
    missionsPrincipales: string;
    profilRechercher: string;
    commentPostuler: string;
    dateAjout: string;


}

export interface RecrutementResponse {
    // trackingId: string;
    trackingId: string;
    dateLimiteDepot: string;
    detailRecrutementResponse: DetailRecrutementResponse; // Sous-objet
    utilisateurProfilResponse: {
        email: string;
        nom: string;
        prenoms: string;
        telephone:string;
    };
    isEnCours: boolean;
    imageUrl: string | null;
}

export interface PostulerResponse {
    trackingId: string;
    utilisateurProfilResponse: any;
    fichierJointResponseList: any;
    dateAjout: string | number | Date;
    recrutementTrackingId: string;
    etat: string;
    listeFichers: {
        cvUrl: string;
    };
    candiat?: {
        nom: string;
        email: string;
    }

}

export interface ReponsePostulant {
    // utilisateurProfilResponse : any;
    trackingId: string;
    etat: string;
    motif: string;
}


export interface ReponseAuxPostulants {
    trackingId: string;
    motif: string;
    postulantId: string;
    etat: string;
    utilisateurProfilResponse: {
      email: string;
      nom: string;
      prenoms: string;
    };
    recrutementResponse: {
      detailRecrutementResponse: {
        titreDuPoste: string;
        lieuDAffectation: string;
        missionsPrincipales: string;
      };
    };
  }
  
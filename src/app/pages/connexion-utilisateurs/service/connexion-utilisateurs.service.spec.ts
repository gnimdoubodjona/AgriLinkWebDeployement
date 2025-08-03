import { TestBed } from '@angular/core/testing';

import { ConnexionUtilisateursService } from './connexion-utilisateurs.service';

describe('ConnexionUtilisateursService', () => {
  let service: ConnexionUtilisateursService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConnexionUtilisateursService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnexionUtilisateursComponent } from './connexion-utilisateurs.component';

describe('ConnexionUtilisateursComponent', () => {
  let component: ConnexionUtilisateursComponent;
  let fixture: ComponentFixture<ConnexionUtilisateursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConnexionUtilisateursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConnexionUtilisateursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAutresUtilisateursComponent } from './liste-autres-utilisateurs.component';

describe('ListeAutresUtilisateursComponent', () => {
  let component: ListeAutresUtilisateursComponent;
  let fixture: ComponentFixture<ListeAutresUtilisateursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListeAutresUtilisateursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeAutresUtilisateursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

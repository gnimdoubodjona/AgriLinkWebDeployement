import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RendezVousRecuComponent } from './rendez-vous-recu.component';

describe('RendezVousRecuComponent', () => {
  let component: RendezVousRecuComponent;
  let fixture: ComponentFixture<RendezVousRecuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RendezVousRecuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RendezVousRecuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

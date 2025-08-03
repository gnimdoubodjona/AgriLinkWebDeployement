import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreerRendezVousComponent } from './creer-rendez-vous.component';

describe('CreerRendezVousComponent', () => {
  let component: CreerRendezVousComponent;
  let fixture: ComponentFixture<CreerRendezVousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreerRendezVousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreerRendezVousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

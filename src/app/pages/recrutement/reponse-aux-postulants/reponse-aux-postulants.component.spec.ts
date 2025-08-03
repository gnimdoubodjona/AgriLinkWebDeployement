import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReponseAuxPostulantsComponent } from './reponse-aux-postulants.component';

describe('ReponseAuxPostulantsComponent', () => {
  let component: ReponseAuxPostulantsComponent;
  let fixture: ComponentFixture<ReponseAuxPostulantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReponseAuxPostulantsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReponseAuxPostulantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

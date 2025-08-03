import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableauPostulantsComponent } from './tableau-postulants.component';

describe('TableauPostulantsComponent', () => {
  let component: TableauPostulantsComponent;
  let fixture: ComponentFixture<TableauPostulantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableauPostulantsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableauPostulantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

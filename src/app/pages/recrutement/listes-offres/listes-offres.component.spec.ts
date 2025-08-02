import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListesOffresComponent } from './listes-offres.component';

describe('ListesOffresComponent', () => {
  let component: ListesOffresComponent;
  let fixture: ComponentFixture<ListesOffresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListesOffresComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListesOffresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

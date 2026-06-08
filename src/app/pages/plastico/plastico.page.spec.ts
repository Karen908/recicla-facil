import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlasticoPage } from './plastico.page';

describe('PlasticoPage', () => {
  let component: PlasticoPage;
  let fixture: ComponentFixture<PlasticoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PlasticoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

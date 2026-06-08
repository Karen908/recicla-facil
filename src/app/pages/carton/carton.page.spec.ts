import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartonPage } from './carton.page';

describe('CartonPage', () => {
  let component: CartonPage;
  let fixture: ComponentFixture<CartonPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CartonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MetalPage } from './metal.page';

describe('MetalPage', () => {
  let component: MetalPage;
  let fixture: ComponentFixture<MetalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MetalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

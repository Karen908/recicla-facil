import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VidrioPage } from './vidrio.page';

describe('VidrioPage', () => {
  let component: VidrioPage;
  let fixture: ComponentFixture<VidrioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VidrioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

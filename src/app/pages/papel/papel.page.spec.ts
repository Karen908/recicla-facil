import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PapelPage } from './papel.page';

describe('PapelPage', () => {
  let component: PapelPage;
  let fixture: ComponentFixture<PapelPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PapelPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Marksheydr2Component } from './marksheydr2.component';

describe('Marksheydr2Component', () => {
  let component: Marksheydr2Component;
  let fixture: ComponentFixture<Marksheydr2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Marksheydr2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Marksheydr2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

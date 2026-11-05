import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vrkassa2Component } from './vrkassa2.component';

describe('Vrkassa2Component', () => {
  let component: Vrkassa2Component;
  let fixture: ComponentFixture<Vrkassa2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vrkassa2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vrkassa2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

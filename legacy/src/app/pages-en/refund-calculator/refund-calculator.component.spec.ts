import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefundCalculatorComponent } from './refund-calculator.component';

describe('RefundCalculatorComponent', () => {
  let component: RefundCalculatorComponent;
  let fixture: ComponentFixture<RefundCalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefundCalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefundCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

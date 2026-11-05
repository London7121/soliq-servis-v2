import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividendAmountsComponent } from './dividend-amounts.component';

describe('DividendAmountsComponent', () => {
  let component: DividendAmountsComponent;
  let fixture: ComponentFixture<DividendAmountsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DividendAmountsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DividendAmountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

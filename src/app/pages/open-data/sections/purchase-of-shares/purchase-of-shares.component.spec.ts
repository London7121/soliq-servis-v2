import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PurchaseOfSharesComponent } from './purchase-of-shares.component';

describe('PurchaseOfSharesComponent', () => {
  let component: PurchaseOfSharesComponent;
  let fixture: ComponentFixture<PurchaseOfSharesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PurchaseOfSharesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PurchaseOfSharesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

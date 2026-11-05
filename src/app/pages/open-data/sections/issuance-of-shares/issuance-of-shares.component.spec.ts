import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuanceOfSharesComponent } from './issuance-of-shares.component';

describe('IssuanceOfSharesComponent', () => {
  let component: IssuanceOfSharesComponent;
  let fixture: ComponentFixture<IssuanceOfSharesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuanceOfSharesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuanceOfSharesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

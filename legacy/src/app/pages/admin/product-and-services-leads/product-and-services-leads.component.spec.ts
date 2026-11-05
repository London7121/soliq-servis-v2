import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductAndServicesLeadsComponent } from './product-and-services-leads.component';

describe('ProductAndServicesLeadsComponent', () => {
  let component: ProductAndServicesLeadsComponent;
  let fixture: ComponentFixture<ProductAndServicesLeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductAndServicesLeadsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductAndServicesLeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

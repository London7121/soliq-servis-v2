import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductAndServicesFormComponent } from './product-and-services-form.component';

describe('ProductAndServicesFormComponent', () => {
  let component: ProductAndServicesFormComponent;
  let fixture: ComponentFixture<ProductAndServicesFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductAndServicesFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductAndServicesFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductAndServicesStatsComponent } from './product-and-services-stats.component';

describe('ProductAndServicesStatsComponent', () => {
  let component: ProductAndServicesStatsComponent;
  let fixture: ComponentFixture<ProductAndServicesStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductAndServicesStatsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductAndServicesStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { ProductAndServicesService } from './product-and-services.service';

describe('ProductAndServicesService', () => {
  let service: ProductAndServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductAndServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

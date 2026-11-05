import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxfreeMainComponent } from './taxfree-main.component';

describe('TaxfreeMainComponent', () => {
  let component: TaxfreeMainComponent;
  let fixture: ComponentFixture<TaxfreeMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxfreeMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaxfreeMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

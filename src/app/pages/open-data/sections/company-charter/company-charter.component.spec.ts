import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyCharterComponent } from './company-charter.component';

describe('CompanyCharterComponent', () => {
  let component: CompanyCharterComponent;
  let fixture: ComponentFixture<CompanyCharterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyCharterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyCharterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

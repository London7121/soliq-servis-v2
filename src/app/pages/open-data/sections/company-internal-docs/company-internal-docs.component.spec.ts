import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompanyInternalDocsComponent } from './company-internal-docs.component';

describe('CompanyInternalDocsComponent', () => {
  let component: CompanyInternalDocsComponent;
  let fixture: ComponentFixture<CompanyInternalDocsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyInternalDocsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompanyInternalDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VacancyAdminComponent } from './vacancy-admin.component';

describe('VacancyAdminComponent', () => {
  let component: VacancyAdminComponent;
  let fixture: ComponentFixture<VacancyAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VacancyAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VacancyAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

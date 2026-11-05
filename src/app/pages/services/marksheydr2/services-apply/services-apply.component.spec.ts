import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesApplyComponent } from './services-apply.component';

describe('ServicesApplyComponent', () => {
  let component: ServicesApplyComponent;
  let fixture: ComponentFixture<ServicesApplyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesApplyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesApplyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyingComponent } from './surveying-admin.component';

describe('SurveyingComponent', () => {
  let component: SurveyingComponent;
  let fixture: ComponentFixture<SurveyingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

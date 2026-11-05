import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerformanceStatsModalComponent } from './performance-stats-modal.component';

describe('PerformanceStatsModalComponent', () => {
  let component: PerformanceStatsModalComponent;
  let fixture: ComponentFixture<PerformanceStatsModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerformanceStatsModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerformanceStatsModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

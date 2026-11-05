import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrWorkerInfoComponent } from './qr-worker-info.component';

describe('QrWorkerInfoComponent', () => {
  let component: QrWorkerInfoComponent;
  let fixture: ComponentFixture<QrWorkerInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QrWorkerInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrWorkerInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

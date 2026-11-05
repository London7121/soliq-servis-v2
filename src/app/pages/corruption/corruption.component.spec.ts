import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorruptionComponent } from './corruption.component';

describe('CorruptionComponent', () => {
  let component: CorruptionComponent;
  let fixture: ComponentFixture<CorruptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CorruptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CorruptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

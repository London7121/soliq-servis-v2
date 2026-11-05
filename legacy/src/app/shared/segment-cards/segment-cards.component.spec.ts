import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SegmentCardsComponent } from './segment-cards.component';

describe('SegmentCardsComponent', () => {
  let component: SegmentCardsComponent;
  let fixture: ComponentFixture<SegmentCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SegmentCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SegmentCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

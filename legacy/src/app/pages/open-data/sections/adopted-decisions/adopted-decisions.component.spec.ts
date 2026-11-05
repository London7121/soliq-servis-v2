import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdoptedDecisionsComponent } from './adopted-decisions.component';

describe('AdoptedDecisionsComponent', () => {
  let component: AdoptedDecisionsComponent;
  let fixture: ComponentFixture<AdoptedDecisionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdoptedDecisionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdoptedDecisionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

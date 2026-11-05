import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AffiliatedPersonsComponent } from './affiliated-persons.component';

describe('AffiliatedPersonsComponent', () => {
  let component: AffiliatedPersonsComponent;
  let fixture: ComponentFixture<AffiliatedPersonsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AffiliatedPersonsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AffiliatedPersonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

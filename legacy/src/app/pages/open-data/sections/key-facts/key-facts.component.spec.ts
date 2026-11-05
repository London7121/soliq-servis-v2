import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyFactsComponent } from './key-facts.component';

describe('KeyFactsComponent', () => {
  let component: KeyFactsComponent;
  let fixture: ComponentFixture<KeyFactsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyFactsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KeyFactsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

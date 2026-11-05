import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoliqAppComponent } from './soliq-app.component';

describe('SoliqAppComponent', () => {
  let component: SoliqAppComponent;
  let fixture: ComponentFixture<SoliqAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoliqAppComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoliqAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

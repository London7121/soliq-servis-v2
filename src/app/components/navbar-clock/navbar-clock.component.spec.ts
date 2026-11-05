import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavbarClockComponent } from './navbar-clock.component';

describe('NavbarClockComponent', () => {
  let component: NavbarClockComponent;
  let fixture: ComponentFixture<NavbarClockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarClockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarClockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

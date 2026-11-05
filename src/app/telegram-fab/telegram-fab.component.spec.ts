import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelegramFabComponent } from './telegram-fab.component';

describe('TelegramFabComponent', () => {
  let component: TelegramFabComponent;
  let fixture: ComponentFixture<TelegramFabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelegramFabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelegramFabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

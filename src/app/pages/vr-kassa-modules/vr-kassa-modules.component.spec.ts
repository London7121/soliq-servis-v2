import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VrKassaModulesComponent } from './vr-kassa-modules.component';

describe('VrKassaModulesComponent', () => {
  let component: VrKassaModulesComponent;
  let fixture: ComponentFixture<VrKassaModulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VrKassaModulesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VrKassaModulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

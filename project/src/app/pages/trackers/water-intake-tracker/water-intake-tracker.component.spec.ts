import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterIntakeTrackerComponent } from './water-intake-tracker.component';

describe('WaterIntakeTrackerComponent', () => {
  let component: WaterIntakeTrackerComponent;
  let fixture: ComponentFixture<WaterIntakeTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WaterIntakeTrackerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WaterIntakeTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

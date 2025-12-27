import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrayerCardComponent } from './prayer-card.component';

describe('PrayerCardComponent', () => {
  let component: PrayerCardComponent;
  let fixture: ComponentFixture<PrayerCardComponent>;

  beforeEach(async function() {
    await TestBed.configureTestingModule({
      declarations: [ PrayerCardComponent ]
    })
    .compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(PrayerCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', function() {
    expect(component).toBeTruthy();
  });
});
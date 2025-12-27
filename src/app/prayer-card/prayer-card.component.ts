import { Component, Input } from '@angular/core';

@Component({
  selector: 'prayer-card',
  // standalone: true, // Removed because 'standalone' is not a known property of @Component
  templateUrl: './prayer-card.component.html',
  styleUrls: ['./prayer-card.component.css']
})
export class PrayerCardComponent {
  @Input() prayer: any;
}

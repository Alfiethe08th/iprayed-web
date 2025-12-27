import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PrayerService {
  prayers = [
    {
      id: 'morning',
      name: 'Morning Prayer',
      totalCount: 98210,
      peopleCount: 12842,
      countries: [
        { country: 'India', count: 21000 },
        { country: 'USA', count: 18000 },
        { country: 'Nepal', count: 12000 }
      ]
    },
    {
      id: 'evening',
      name: 'Evening Gratitude',
      totalCount: 65400,
      peopleCount: 9430,
      countries: [
        { country: 'Japan', count: 14000 },
        { country: 'UK', count: 9000 }
      ]
    }
  ];
}

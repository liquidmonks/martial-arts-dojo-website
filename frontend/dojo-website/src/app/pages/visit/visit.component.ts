import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-visit',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './visit.component.html',
})
export class VisitComponent {
  readonly address = ['123 Example Street', 'Springfield, ST 00000'];
  readonly phone = '(555) 010-0100';
  readonly email = 'hello@example.com';
  readonly hours = [
    { day: 'Monday', hours: '6:00 pm - 8:00 pm' },
    { day: 'Wednesday', hours: '6:30 pm - 8:30 pm' },
    { day: 'Thursday', hours: '6:00 pm - 8:00 pm' },
    { day: 'Saturday', hours: '9:00 am - 1:00 pm' },
  ];
  readonly faqs = [
    { q: 'Do I need experience?', a: 'No. Most of our students began as complete beginners.' },
    { q: 'What should I wear to a first class?', a: 'Comfortable athletic clothing. We will help you with a uniform later.' },
    { q: 'Can I watch a class first?', a: 'Absolutely. Stop by during any class hours and take a seat at the edge of the mat.' },
  ];
}

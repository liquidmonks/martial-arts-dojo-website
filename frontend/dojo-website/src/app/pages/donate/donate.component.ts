import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-donate',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './donate.component.html',
})
export class DonateComponent {
  readonly tiers = [
    { amount: 25, purpose: 'Replaces a worn mat cover' },
    { amount: 75, purpose: 'Sponsors a month of kids-class equipment' },
    { amount: 150, purpose: 'Funds a scholarship for one student for a season' },
  ];
}

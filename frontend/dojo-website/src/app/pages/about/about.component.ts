import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-about',
    imports: [RouterLink],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './about.component.html'
})
export class AboutComponent {
  readonly pillars = [
    { title: 'Respect', text: 'We bow, we listen, and we take care of our training partners and our space.' },
    { title: 'Practice', text: 'Small, consistent steps. Everyone starts as a beginner, including the teachers.' },
    { title: 'Community', text: 'Students of every age and background train side by side, then share tea afterwards.' },
  ];
}

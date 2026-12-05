import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'dojo-website';
  readonly dojoName = 'Northside Budokan';
  readonly links = [
    { path: '/about', label: 'About' },
    { path: '/classes', label: 'Classes' },
    { path: '/instructors', label: 'Instructors' },
    { path: '/seminars', label: 'Seminars' },
    { path: '/news-events', label: 'News & Events' },
    { path: '/resources', label: 'Resources' },
    { path: '/storefront', label: 'Storefront' },
    { path: '/donate', label: 'Donate' },
    { path: '/visit', label: 'Visit' },
  ];
}

import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about.component';
import { ClassesComponent } from './pages/classes/classes.component';
import { DonateComponent } from './pages/donate/donate.component';
import { InstructorsComponent } from './pages/instructors/instructors.component';
import { NewsEventsComponent } from './pages/news-events/news-events.component';
import { ResourcesComponent } from './pages/resources/resources.component';
import { SeminarsComponent } from './pages/seminars/seminars.component';
import { StorefrontComponent } from './pages/storefront/storefront.component';
import { VisitComponent } from './pages/visit/visit.component';

export const routes: Routes = [
  { path: 'about', component: AboutComponent, title: 'About | Northside Budokan' },
  { path: 'classes', component: ClassesComponent, title: 'Classes | Northside Budokan' },
  { path: 'donate', component: DonateComponent, title: 'Donate | Northside Budokan' },
  { path: 'instructors', component: InstructorsComponent, title: 'Instructors | Northside Budokan' },
  { path: 'news-events', component: NewsEventsComponent, title: 'News & Events | Northside Budokan' },
  { path: 'resources', component: ResourcesComponent, title: 'Resources | Northside Budokan' },
  { path: 'seminars', component: SeminarsComponent, title: 'Seminars | Northside Budokan' },
  { path: 'storefront', component: StorefrontComponent, title: 'Storefront | Northside Budokan' },
  { path: 'visit', component: VisitComponent, title: 'Visit | Northside Budokan' },
  { path: '', redirectTo: 'about', pathMatch: 'full' },
  { path: '**', redirectTo: 'about' },
];

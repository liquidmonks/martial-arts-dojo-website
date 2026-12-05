import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NewsEventsComponent } from './news-events.component';

describe('NewsEventsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsEventsComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(NewsEventsComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('New beginner series');
  });
});

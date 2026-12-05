import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SeminarsComponent } from './seminars.component';

describe('SeminarsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeminarsComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(SeminarsComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Winter Intensive');
  });
});

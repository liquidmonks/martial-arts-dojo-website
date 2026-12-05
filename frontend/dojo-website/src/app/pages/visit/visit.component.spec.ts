import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { VisitComponent } from './visit.component';

describe('VisitComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(VisitComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Training hours');
  });
});

import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StorefrontComponent } from './storefront.component';

describe('StorefrontComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StorefrontComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(StorefrontComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Oak Bokken');
  });
});

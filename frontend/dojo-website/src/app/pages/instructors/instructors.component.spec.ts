import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { InstructorsComponent } from './instructors.component';

describe('InstructorsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstructorsComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(InstructorsComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Hana Mori');
  });
});

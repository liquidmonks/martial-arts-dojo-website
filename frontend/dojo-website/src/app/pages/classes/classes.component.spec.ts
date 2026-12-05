import { provideHttpClient, withXhr } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ClassesComponent } from './classes.component';

describe('ClassesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassesComponent],
      providers: [provideRouter([]), provideHttpClient(withXhr())],
    }).compileComponents();
  });

  it('renders its page content', () => {
    const fixture = TestBed.createComponent(ClassesComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Beginner Aikido');
  });
});

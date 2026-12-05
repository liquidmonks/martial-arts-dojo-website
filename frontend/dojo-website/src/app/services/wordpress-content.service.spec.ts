import { provideHttpClient, withXhr } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SAMPLE_CLASSES, SAMPLE_NEWS } from './sample-data';
import { WP_API_BASE_URL, WordPressContentService, stripHtml } from './wordpress-content.service';

function setup(baseUrl: string) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(withXhr()), provideHttpClientTesting(), { provide: WP_API_BASE_URL, useValue: baseUrl }],
  });
  return {
    service: TestBed.inject(WordPressContentService),
    http: TestBed.inject(HttpTestingController),
  };
}

describe('WordPressContentService', () => {
  it('returns sample data without any HTTP call when no WordPress URL is configured', (done) => {
    const { service, http } = setup('');
    expect(service.usingWordPress).toBeFalse();
    service.getClasses().subscribe((classes) => {
      expect(classes).toEqual(SAMPLE_CLASSES);
      http.verify();
      done();
    });
  });

  it('maps WordPress posts and strips HTML', (done) => {
    const { service, http } = setup('https://cms.example.com/wp-json/');
    service.getNews().subscribe((posts) => {
      expect(posts).toEqual([{ id: 7, title: 'Tom & Jerry', excerpt: 'Hello world', date: '2026-01-02' }]);
      done();
    });
    const req = http.expectOne((r) => r.url === 'https://cms.example.com/wp-json/wp/v2/posts');
    req.flush([{ id: 7, date: '2026-01-02T10:00:00', title: { rendered: 'Tom &amp; Jerry' }, excerpt: { rendered: '<p>Hello <b>world</b></p>' } }]);
  });

  it('maps custom fields for classes', (done) => {
    const { service, http } = setup('https://cms.example.com/wp-json');
    service.getClasses().subscribe(([c]) => {
      expect(c.day).toBe('Friday');
      expect(c.startTime).toBe('18:00');
      expect(c.level).toBe('All levels');
      done();
    });
    http.expectOne((r) => r.url.endsWith('/wp/v2/classes')).flush([{ id: 1, title: { rendered: 'Test' }, acf: { day: 'Friday', start_time: '18:00' } }]);
  });

  it('falls back to sample data when WordPress fails', (done) => {
    const { service, http } = setup('https://cms.example.com/wp-json');
    service.getNews().subscribe((posts) => {
      expect(posts).toEqual(SAMPLE_NEWS);
      done();
    });
    http.expectOne((r) => r.url.endsWith('/wp/v2/posts')).flush('boom', { status: 500, statusText: 'Server Error' });
  });

  it('falls back to sample data when WordPress returns an empty list', (done) => {
    const { service, http } = setup('https://cms.example.com/wp-json');
    service.getNews().subscribe((posts) => {
      expect(posts).toEqual(SAMPLE_NEWS);
      done();
    });
    http.expectOne((r) => r.url.endsWith('/wp/v2/posts')).flush([]);
  });
});

describe('stripHtml', () => {
  it('removes tags and decodes common entities', () => {
    expect(stripHtml('<p>A &amp; B&nbsp;<em>C</em></p>')).toBe('A & B C');
    expect(stripHtml(undefined)).toBe('');
  });
});

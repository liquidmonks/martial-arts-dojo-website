import { HttpClient } from '@angular/common/http';
import { Injectable, InjectionToken, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { DojoClass, Instructor, NewsPost, Product, Seminar } from '../models';
import { SAMPLE_CLASSES, SAMPLE_INSTRUCTORS, SAMPLE_NEWS, SAMPLE_PRODUCTS, SAMPLE_SEMINARS } from './sample-data';

/** WordPress REST API root (e.g. https://cms.example.com/wp-json). Empty string = sample data only. */
export const WP_API_BASE_URL = new InjectionToken<string>('WP_API_BASE_URL', {
  providedIn: 'root',
  factory: () => environment.wpApiBaseUrl,
});

type WpRecord = {
  id: number;
  date?: string;
  title?: { rendered?: string };
  content?: { rendered?: string };
  excerpt?: { rendered?: string };
  acf?: Record<string, unknown>;
};

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#8217;': '’', '&nbsp;': ' ' };

export function stripHtml(html: string | undefined): string {
  return (html ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:amp|lt|gt|quot|nbsp|#039|#8217);/g, (m) => ENTITIES[m] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

function field(r: WpRecord, key: string, fallback = ''): string {
  const v = r.acf?.[key];
  return v === undefined || v === null ? fallback : String(v);
}

@Injectable({ providedIn: 'root' })
export class WordPressContentService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(WP_API_BASE_URL).replace(/\/+$/, '');

  get usingWordPress(): boolean {
    return this.baseUrl.length > 0;
  }

  getClasses(): Observable<DojoClass[]> {
    return this.fetch('classes', SAMPLE_CLASSES, (r) => ({
      id: r.id,
      title: stripHtml(r.title?.rendered),
      description: stripHtml(r.excerpt?.rendered ?? r.content?.rendered),
      day: field(r, 'day'),
      startTime: field(r, 'start_time'),
      endTime: field(r, 'end_time'),
      level: field(r, 'level', 'All levels'),
      instructor: field(r, 'instructor'),
    }));
  }

  getInstructors(): Observable<Instructor[]> {
    return this.fetch('instructors', SAMPLE_INSTRUCTORS, (r) => ({
      id: r.id,
      name: stripHtml(r.title?.rendered),
      rank: field(r, 'rank'),
      bio: stripHtml(r.content?.rendered ?? r.excerpt?.rendered),
    }));
  }

  getNews(): Observable<NewsPost[]> {
    return this.fetch('posts', SAMPLE_NEWS, (r) => ({
      id: r.id,
      title: stripHtml(r.title?.rendered),
      excerpt: stripHtml(r.excerpt?.rendered),
      date: (r.date ?? '').slice(0, 10),
    }));
  }

  getSeminars(): Observable<Seminar[]> {
    return this.fetch('seminars', SAMPLE_SEMINARS, (r) => ({
      id: r.id,
      title: stripHtml(r.title?.rendered),
      description: stripHtml(r.excerpt?.rendered ?? r.content?.rendered),
      date: field(r, 'date', (r.date ?? '').slice(0, 10)),
      location: field(r, 'location'),
      guestInstructor: field(r, 'guest_instructor'),
      fee: field(r, 'fee'),
    }));
  }

  getProducts(): Observable<Product[]> {
    return this.fetch('products', SAMPLE_PRODUCTS, (r) => ({
      id: r.id,
      name: stripHtml(r.title?.rendered),
      description: stripHtml(r.excerpt?.rendered ?? r.content?.rendered),
      price: Number(field(r, 'price', '0')) || 0,
      category: field(r, 'category', 'Gear'),
    }));
  }

  /**
   * Fetches `/wp/v2/<resource>` from WordPress and maps it. Falls back to `sample`
   * when no backend is configured, the request fails, or WordPress returns nothing.
   */
  private fetch<T>(resource: string, sample: T[], mapper: (r: WpRecord) => T): Observable<T[]> {
    if (!this.usingWordPress) {
      return of(sample);
    }
    return this.http.get<WpRecord[]>(`${this.baseUrl}/wp/v2/${resource}`, { params: { per_page: 50 } }).pipe(
      map((rows) => (Array.isArray(rows) && rows.length ? rows.map(mapper) : sample)),
      catchError(() => of(sample)),
    );
  }
}

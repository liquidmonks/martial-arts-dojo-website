import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
  selector: 'app-news-events',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './news-events.component.html',
})
export class NewsEventsComponent {
  readonly posts = toSignal(inject(WordPressContentService).getNews(), { initialValue: [] });
}

import { DatePipe } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
    selector: 'app-news-events',
    imports: [DatePipe],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './news-events.component.html'
})
export class NewsEventsComponent {
  readonly posts = toSignal(inject(WordPressContentService).getNews(), { initialValue: [] });
}

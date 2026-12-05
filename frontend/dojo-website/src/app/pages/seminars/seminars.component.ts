import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
  selector: 'app-seminars',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './seminars.component.html',
})
export class SeminarsComponent {
  readonly seminars = toSignal(inject(WordPressContentService).getSeminars(), { initialValue: [] });
}

import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
  selector: 'app-instructors',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './instructors.component.html',
})
export class InstructorsComponent {
  readonly instructors = toSignal(inject(WordPressContentService).getInstructors(), { initialValue: [] });
}

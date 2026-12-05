import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
  selector: 'app-classes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './classes.component.html',
})
export class ClassesComponent {
  readonly classes = toSignal(inject(WordPressContentService).getClasses(), { initialValue: [] });
}

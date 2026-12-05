import { CurrencyPipe } from '@angular/common';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
    selector: 'app-storefront',
    imports: [CurrencyPipe],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './storefront.component.html'
})
export class StorefrontComponent {
  readonly products = toSignal(inject(WordPressContentService).getProducts(), { initialValue: [] });
}

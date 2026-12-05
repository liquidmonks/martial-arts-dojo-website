import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { WordPressContentService } from '../../services/wordpress-content.service';

@Component({
  selector: 'app-storefront',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './storefront.component.html',
})
export class StorefrontComponent {
  readonly products = toSignal(inject(WordPressContentService).getProducts(), { initialValue: [] });
}

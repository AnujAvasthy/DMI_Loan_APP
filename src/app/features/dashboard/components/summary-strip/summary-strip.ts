import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-summary-strip',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './summary-strip.html',
  styleUrl: './summary-strip.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SummaryStrip {
  readonly totalApplications = input.required<number>();
  readonly totalAmount = input.required<number>();
  readonly approvalRate = input.required<number>();
}


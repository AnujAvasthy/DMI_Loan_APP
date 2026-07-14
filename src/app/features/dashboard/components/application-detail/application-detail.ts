import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { LoanApplication } from '../../models/loan-application';

@Component({
  selector: 'app-application-detail',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe
  ],
  templateUrl: './application-detail.html',
  styleUrl: './application-detail.scss'
})
export class ApplicationDetail {

  readonly loan = input.required<LoanApplication>();

  readonly close = output<void>();

}
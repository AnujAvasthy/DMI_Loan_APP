import { Component, computed, input, output, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';

import { LoanApplication } from '../../models/loan-application';
import { StatusChip } from '../../../../shared/components/status-chip/status-chip';

@Component({
  selector: 'app-application-list',
  imports: [
    CurrencyPipe,
    DatePipe,
    StatusChip
  ],
  templateUrl: './application-list.html',
  styleUrl: './application-list.scss'
})
export class ApplicationList {

  readonly loans = input.required<LoanApplication[]>();

  readonly viewLoan = output<LoanApplication>();

  readonly currentPage = signal(1);
  readonly pageSize = signal(9);

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.loans().length / this.pageSize()))
  );

  readonly pageStart = computed(() =>
    this.loans().length === 0
      ? 0
      : (this.currentPage() - 1) * this.pageSize() + 1
  );

  readonly pageEnd = computed(() =>
    Math.min(this.loans().length, this.currentPage() * this.pageSize())
  );

  readonly pagedLoans = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    const end = start + this.pageSize();
    return this.loans().slice(start, end);
  });

  readonly pageItems = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => ({
        key: `${i + 1}`,
        page: i + 1,
      }));
    }

    const pages: Array<{ key: string; page: number | '...' }> = [
      { key: '1', page: 1 },
    ];

    const left = Math.max(2, current - 1);
    const right = Math.min(total - 1, current + 1);

    if (left > 2) {
      pages.push({ key: 'dots-left', page: '...' });
    }

    for (let page = left; page <= right; page++) {
      pages.push({ key: String(page), page });
    }

    if (right < total - 1) {
      pages.push({ key: 'dots-right', page: '...' });
    }

    pages.push({ key: String(total), page: total });
    return pages;
  });

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(value => value - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(value => value + 1);
    }
  }

  setPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

}
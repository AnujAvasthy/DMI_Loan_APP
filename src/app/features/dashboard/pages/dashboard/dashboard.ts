import { Component, computed, inject, signal } from '@angular/core';

import { LoanService } from '../../services/loan';
import { LoanApplication } from '../../models/loan-application';

import { SummaryStrip } from '../../components/summary-strip/summary-strip';
import { FilterPanel } from '../../components/filter-panel/filter-panel';
import { ApplicationList } from '../../components/application-list/application-list';
import { ApplicationDetail } from '../../components/application-detail/application-detail';

@Component({
  selector: 'app-dashboard',
  imports: [
    SummaryStrip,
    FilterPanel,
    ApplicationList,
    ApplicationDetail
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

  private readonly loanService = inject(LoanService);

  readonly selectedLoan = signal<LoanApplication | null>(null);

readonly isDrawerOpen = signal(false);

  readonly loans = signal<LoanApplication[]>([]);

  readonly searchText = signal('');

  readonly selectedLoanType = signal('All');

  readonly selectedStatus = signal('All');

  readonly sortBy = signal('Newest');

  readonly isFilterOpen = signal(false);

  constructor() {
    this.loadLoans();
  }

  private loadLoans(): void {
    this.loanService.getLoans().subscribe({
      next: (response) => this.loans.set(response)
    });
  }

  readonly summary = computed(() => {

    const applications = this.loans();

    const totalApplications = applications.length;

    const totalAmount = applications.reduce(
      (total, loan) => total + loan.amount,
      0
    );

    const approvedApplications = applications.filter(
      loan => loan.status === 'Approved'
    ).length;

    const approvalRate = totalApplications
      ? Math.round((approvedApplications / totalApplications) * 100)
      : 0;

    return {
      totalApplications,
      totalAmount,
      approvalRate
    };

  });

  readonly filteredLoans = computed(() => {

    let data = [...this.loans()];

    const search = this.searchText().trim().toLowerCase();

    if (search) {

      data = data.filter(loan =>
        loan.applicantName.toLowerCase().includes(search) ||
        loan.id.toLowerCase().includes(search)
      );

    }

    if (this.selectedLoanType() !== 'All') {

      data = data.filter(
        loan => loan.loanType === this.selectedLoanType()
      );

    }

    if (this.selectedStatus() !== 'All') {

      data = data.filter(
        loan => loan.status === this.selectedStatus()
      );

    }

    switch (this.sortBy()) {

      case 'AmountDesc':

        data.sort((a, b) => b.amount - a.amount);

        break;

      case 'AmountAsc':

        data.sort((a, b) => a.amount - b.amount);

        break;

      case 'DateAsc':

        data.sort((a, b) =>
          new Date(a.appliedDate).getTime() -
          new Date(b.appliedDate).getTime()
        );

        break;

      case 'DateDesc':

      default:

        data.sort((a, b) =>
          new Date(b.appliedDate).getTime() -
          new Date(a.appliedDate).getTime()
        );

    }

    return data;

  });

  openLoanDetails(loan: LoanApplication): void {

  this.selectedLoan.set(loan);

  this.isDrawerOpen.set(true);

}

toggleFilter(): void {

  this.isFilterOpen.set(!this.isFilterOpen());

}

closeDrawer(): void {

  this.isDrawerOpen.set(false);

}


}

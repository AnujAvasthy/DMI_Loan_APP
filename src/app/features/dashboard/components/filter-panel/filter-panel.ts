import { Component, model } from '@angular/core';

@Component({
  selector: 'app-filter-panel',
  imports: [],
  templateUrl: './filter-panel.html',
  styleUrl: './filter-panel.scss'
})
export class FilterPanel {

  readonly searchText = model('');

  readonly loanType = model('All');

  readonly status = model('All');

  readonly sortBy = model('DateDesc');

  updateSearchText(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.searchText.set(target?.value ?? '');
  }

  updateSelection(event: Event, field: 'loanType' | 'status' | 'sortBy'): void {
    const target = event.target as HTMLSelectElement | null;
    const value = target?.value ?? 'All';

    if (field === 'loanType') {
      this.loanType.set(value);
    } else if (field === 'status') {
      this.status.set(value);
    } else {
      this.sortBy.set(value);
    }
  }

}
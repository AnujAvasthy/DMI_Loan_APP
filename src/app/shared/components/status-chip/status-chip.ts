import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-status-chip',
  standalone: true,
  imports: [],
  templateUrl: './status-chip.html',
  styleUrl: './status-chip.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusChip {

  

  readonly status = input.required<string>();

}
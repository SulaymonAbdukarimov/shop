import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon, IconName } from '../icon/icon';

/** Content projection namunasi: tugmalar <ng-content> orqali beriladi */
@Component({
  selector: 'app-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="card flex flex-col items-center px-6 py-16 text-center">
      <div class="rounded-full bg-brand-50 p-4 text-brand-600 dark:bg-slate-800">
        <app-icon [name]="icon()" [size]="32" />
      </div>
      <h2 class="mt-4 text-xl font-bold">{{ title() }}</h2>
      <p class="mt-2 max-w-sm text-slate-500 dark:text-slate-400">{{ description() }}</p>
      <div class="mt-6 flex gap-3">
        <ng-content />
      </div>
    </div>
  `,
})
export class EmptyState {
  readonly icon = input<IconName>('bag');
  readonly title = input.required<string>();
  readonly description = input('');
}

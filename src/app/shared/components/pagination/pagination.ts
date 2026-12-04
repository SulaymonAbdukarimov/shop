import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @if (totalPages() > 1) {
      <nav class="flex items-center justify-center gap-1" aria-label="Sahifalar">
        <button
          class="btn-outline !px-2.5"
          [disabled]="page() === 1"
          (click)="go(page() - 1)"
          aria-label="Oldingi"
        >
          <app-icon name="chevronLeft" [size]="16" />
        </button>
        @for (p of pages(); track $index) {
          @if (p === null) {
            <span class="px-2 text-slate-400">…</span>
          } @else {
            <button
              class="btn !px-3.5"
              [class]="
                p === page()
                  ? 'bg-brand-600 text-white'
                  : 'hover:bg-slate-200 dark:hover:bg-slate-800'
              "
              [attr.aria-current]="p === page() ? 'page' : null"
              (click)="go(p)"
            >
              {{ p }}
            </button>
          }
        }
        <button
          class="btn-outline !px-2.5"
          [disabled]="page() === totalPages()"
          (click)="go(page() + 1)"
          aria-label="Keyingi"
        >
          <app-icon name="chevronRight" [size]="16" />
        </button>
      </nav>
    }
  `,
})
export class Pagination {
  readonly total = input.required<number>();
  readonly limit = input.required<number>();
  readonly page = input.required<number>();
  readonly pageChange = output<number>();

  protected readonly totalPages = computed(() => Math.ceil(this.total() / this.limit()));

  /** 1 … 4 5 6 … 20 ko'rinishidagi sahifalar ro'yxati */
  protected readonly pages = computed<(number | null)[]>(() => {
    const total = this.totalPages();
    const current = this.page();
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

    const result: (number | null)[] = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) result.push(null);
    for (let i = start; i <= end; i++) result.push(i);
    if (end < total - 1) result.push(null);
    result.push(total);
    return result;
  });

  go(page: number): void {
    if (page !== this.page()) this.pageChange.emit(page);
  }
}

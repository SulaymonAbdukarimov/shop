import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating-stars',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center gap-1" [attr.aria-label]="'Reyting: ' + rating()">
      <div class="flex">
        @for (star of stars(); track $index) {
          <svg
            viewBox="0 0 20 20"
            class="h-4 w-4"
            [class]="star ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'"
            fill="currentColor"
          >
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        }
      </div>
      @if (showValue()) {
        <span class="text-xs font-medium text-slate-500 dark:text-slate-400">{{
          rating() | number: '1.1-1'
        }}</span>
      }
    </div>
  `,
  imports: [DecimalPipe],
})
export class RatingStars {
  readonly rating = input.required<number>();
  readonly showValue = input(true);
  protected readonly stars = computed(() =>
    Array.from({ length: 5 }, (_, i) => i < Math.round(this.rating())),
  );
}

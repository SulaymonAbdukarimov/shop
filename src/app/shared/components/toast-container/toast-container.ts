import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toast-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div
      class="pointer-events-none fixed bottom-4 right-4 z-50 flex w-80 flex-col gap-2"
      aria-live="polite"
    >
      @for (t of toastService.toasts(); track t.id) {
        <div
          class="toast pointer-events-auto flex items-start gap-3 rounded-xl px-4 py-3 text-sm text-white shadow-lg"
          [class.bg-emerald-600]="t.type === 'success'"
          [class.bg-rose-600]="t.type === 'error'"
          [class.bg-slate-800]="t.type === 'info'"
        >
          <span class="flex-1">{{ t.message }}</span>
          <button
            (click)="toastService.dismiss(t.id)"
            aria-label="Yopish"
            class="opacity-70 hover:opacity-100"
          >
            <app-icon name="close" [size]="16" />
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .toast {
      animation: slide-in 250ms ease-out;
    }
  `,
})
export class ToastContainer {
  protected readonly toastService = inject(ToastService);
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-top-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (loading.isLoading()) {
      <div class="fixed inset-x-0 top-0 z-[60] h-1 overflow-hidden bg-brand-100">
        <div class="bar h-full w-1/3 bg-brand-600"></div>
      </div>
    }
  `,
  styles: `
    .bar {
      animation: load 1s ease-in-out infinite;
    }
    @keyframes load {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(300%);
      }
    }
  `,
})
export class TopLoader {
  protected readonly loading = inject(LoadingService);
}

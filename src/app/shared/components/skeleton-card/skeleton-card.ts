import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-skeleton-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="card overflow-hidden p-3" aria-hidden="true">
      <div class="shimmer aspect-square rounded-xl"></div>
      <div class="shimmer mt-4 h-4 w-3/4 rounded"></div>
      <div class="shimmer mt-2 h-3 w-1/2 rounded"></div>
      <div class="shimmer mt-4 h-9 w-full rounded-xl"></div>
    </div>
  `,
  styleUrl: './skeleton-card.scss',
})
export class SkeletonCard {}

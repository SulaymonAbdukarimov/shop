import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { Icon } from '../../shared/components/icon/icon';
import { ImgFallbackDirective } from '../../shared/directives/img-fallback.directive';
import { TimeAgoPipe } from '../../shared/pipes/time-ago.pipe';

type ProfileTab = 'info' | 'orders';

@Component({
  selector: 'app-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    CurrencyPipe,
    DatePipe,
    TitleCasePipe,
    TimeAgoPipe,
    EmptyState,
    Icon,
    ImgFallbackDirective,
  ],
  templateUrl: './profile.html',
})
export class Profile {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);
  protected readonly orders = inject(OrderService);

  /** ?tab=orders — query param input bo'lib keladi */
  readonly tab = input<ProfileTab>('info');

  /** /auth/me — Bearer token bilan so'rov (authInterceptor) */
  protected readonly profile = toSignal(this.auth.getProfile());

  setTab(tab: ProfileTab): void {
    this.router.navigate([], { queryParams: { tab: tab === 'info' ? null : tab } });
  }
}

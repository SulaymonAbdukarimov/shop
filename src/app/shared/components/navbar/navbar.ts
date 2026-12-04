import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { ThemeService } from '../../../core/services/theme.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { ClickOutsideDirective } from '../../directives/click-outside.directive';
import { ImgFallbackDirective } from '../../directives/img-fallback.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Icon, ClickOutsideDirective, ImgFallbackDirective],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly auth = inject(AuthService);
  protected readonly cart = inject(CartService);
  protected readonly wishlist = inject(WishlistService);
  protected readonly theme = inject(ThemeService);

  protected readonly mobileOpen = signal(false);
  protected readonly userMenuOpen = signal(false);

  protected readonly links = [
    { path: '/', label: 'Bosh sahifa', exact: true },
    { path: '/products', label: 'Mahsulotlar', exact: false },
  ];

  constructor() {
    // Sahifa almashganda mobil menyu va dropdownni yopamiz
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.mobileOpen.set(false);
        this.userMenuOpen.set(false);
      });
  }

  logout(): void {
    this.userMenuOpen.set(false);
    this.auth.logout();
  }
}

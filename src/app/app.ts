import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { Footer } from './shared/components/footer/footer';
import { Navbar } from './shared/components/navbar/navbar';
import { ToastContainer } from './shared/components/toast-container/toast-container';
import { TopLoader } from './shared/components/top-loader/top-loader';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Navbar, Footer, ToastContainer, TopLoader],
  template: `
    <app-top-loader />
    <div class="flex min-h-screen flex-col">
      <app-navbar />
      <main class="flex-1">
        <router-outlet />
      </main>
      <app-footer />
    </div>
    <app-toast-container />
  `,
})
export class App {
  // ThemeService'ni ilova boshlanishida yaratamiz (dark mode darhol qo'llanadi)
  private readonly theme = inject(ThemeService);
}

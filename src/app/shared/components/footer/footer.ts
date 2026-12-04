import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="mt-20 border-t border-slate-200 py-10 dark:border-slate-800">
      <div
        class="container-page flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row"
      >
        <p>© {{ year }} ShopNest — Angular portfolio loyihasi. Ma’lumotlar: DummyJSON API.</p>
        <div class="flex gap-4">
          <a routerLink="/products" class="hover:text-brand-600">Mahsulotlar</a>
          <a href="https://github.com/" target="_blank" rel="noopener" class="hover:text-brand-600"
            >GitHub</a
          >
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p class="text-8xl font-extrabold text-brand-600">404</p>
      <h1 class="mt-4 text-2xl font-bold">Sahifa topilmadi</h1>
      <p class="mt-2 text-slate-500">Siz qidirgan sahifa mavjud emas yoki o‘chirilgan.</p>
      <a routerLink="/" class="btn-primary mt-6">Bosh sahifaga qaytish</a>
    </div>
  `,
})
export class NotFound {}

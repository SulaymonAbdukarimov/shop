import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { merge, of, startWith, switchMap } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

const MESSAGES: Record<string, (err: any) => string> = {
  required: () => 'Bu maydon majburiy',
  email: () => 'Email noto‘g‘ri',
  minlength: (e) => `Kamida ${e.requiredLength} ta belgi`,
  maxlength: (e) => `Ko‘pi bilan ${e.requiredLength} ta belgi`,
  uzPhone: () => 'Format: +998 90 123 45 67',
  cardNumber: () => 'Karta raqami noto‘g‘ri',
  expiryFormat: () => 'Format: MM/YY',
  expired: () => 'Karta muddati o‘tgan',
  pattern: () => 'Format noto‘g‘ri',
  blank: () => 'Faqat bo‘shliq bo‘lishi mumkin emas',
  minWords: (e) => `Kamida ${e.required} ta so‘z kiriting`,
};

/** Har bir form maydoni ostida xatoni chiqaradi: <app-form-error [control]="form.controls.email" /> */
@Component({
  selector: 'app-form-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (message(); as msg) {
      <p class="mt-1 text-xs font-medium text-rose-500" role="alert">{{ msg }}</p>
    }
  `,
})
export class FormError {
  readonly control = input.required<AbstractControl>();

  // Control holati o'zgarganda (qiymat yoki touched) signalni yangilaymiz
  private readonly tick = toSignal(
    toObservable(this.control).pipe(
      switchMap((c) => merge(c.events, of(null)).pipe(startWith(null))),
    ),
  );

  protected readonly message = computed(() => {
    this.tick();
    const c = this.control();
    if (!c.errors || !(c.touched || c.dirty)) return null;
    const key = Object.keys(c.errors)[0];
    return MESSAGES[key]?.(c.errors[key]) ?? 'Qiymat noto‘g‘ri';
  });
}

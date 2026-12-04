import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize, map, startWith } from 'rxjs';
import { PaymentMethod } from '../../core/models/order.model';
import { HasUnsavedChanges } from '../../core/guards/unsaved-changes.guard';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../core/services/toast.service';
import { FormError } from '../../shared/components/form-error/form-error';
import { Icon } from '../../shared/components/icon/icon';
import { CustomValidators } from '../../shared/validators/custom-validators';

@Component({
  selector: 'app-checkout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink, FormError, Icon],
  templateUrl: './checkout.html',
})
export class Checkout implements HasUnsavedChanges {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly orders = inject(OrderService);
  protected readonly cart = inject(CartService);
  private readonly auth = inject(AuthService);

  protected readonly cities = [
    'Toshkent',
    'Samarqand',
    'Buxoro',
    'Andijon',
    'Namangan',
    'Farg‘ona',
    'Xorazm',
    'Navoiy',
    'Qashqadaryo',
    'Surxondaryo',
    'Jizzax',
    'Sirdaryo',
    'Qoraqalpog‘iston',
  ];
  protected readonly steps = ['Yetkazish', 'To‘lov', 'Tasdiqlash'];
  protected readonly paymentOptions: { value: PaymentMethod; label: string }[] = [
    { value: 'card', label: '💳 Karta orqali' },
    { value: 'cash', label: '💵 Naqd pul' },
  ];
  protected readonly step = signal(0);
  protected readonly submitting = signal(false);
  private submitted = false;

  /** Ichma-ich FormGroup: shipping + payment */
  protected readonly form = this.fb.group({
    shipping: this.fb.group({
      fullName: [
        this.auth.fullName(),
        [Validators.required, CustomValidators.notBlank, CustomValidators.minWords(2)],
      ],
      phone: ['+998 ', [Validators.required, CustomValidators.uzPhone]],
      city: ['Toshkent', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      comment: ['', Validators.maxLength(200)],
    }),
    payment: this.fb.group({
      method: this.fb.control<PaymentMethod>('card'),
      cardNumber: ['', [Validators.required, CustomValidators.cardNumber]],
      expiry: ['', [Validators.required, CustomValidators.expiryDate]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
    }),
  });

  protected readonly shipping = this.form.controls.shipping;
  protected readonly payment = this.form.controls.payment;

  protected readonly paymentMethod = toSignal(
    this.payment.controls.method.valueChanges.pipe(startWith(this.payment.controls.method.value)),
    { requireSync: true },
  );
  protected readonly commentLength = toSignal(
    this.shipping.controls.comment.valueChanges.pipe(
      map((v) => v.length),
      startWith(0),
    ),
    { requireSync: true },
  );

  constructor() {
    // To'lov usuli "naqd" bo'lsa karta maydonlarini o'chirib qo'yamiz (disabled control validatsiyadan o'tmaydi)
    this.payment.controls.method.valueChanges.pipe(takeUntilDestroyed()).subscribe((method) => {
      const { cardNumber, expiry, cvv } = this.payment.controls;
      for (const c of [cardNumber, expiry, cvv]) {
        if (method === 'cash') c.disable();
        else c.enable();
      }
    });

    // Karta raqamini avtomatik formatlash: 4242424242424242 → 4242 4242 4242 4242
    this.payment.controls.cardNumber.valueChanges.pipe(takeUntilDestroyed()).subscribe((v) => {
      const formatted = v
        .replace(/\D/g, '')
        .slice(0, 16)
        .replace(/(\d{4})(?=\d)/g, '$1 ');
      if (formatted !== v)
        this.payment.controls.cardNumber.setValue(formatted, { emitEvent: false });
    });

    this.payment.controls.expiry.valueChanges.pipe(takeUntilDestroyed()).subscribe((v) => {
      const digits = v.replace(/\D/g, '').slice(0, 4);
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
      if (formatted !== v) this.payment.controls.expiry.setValue(formatted, { emitEvent: false });
    });
  }

  protected maskedCard(): string {
    const num = this.payment.controls.cardNumber.value.replace(/\s/g, '');
    return num ? `•••• ${num.slice(-4)}` : '';
  }

  next(): void {
    const group = this.step() === 0 ? this.shipping : this.payment;
    if (group.invalid) {
      group.markAllAsTouched();
      return;
    }
    this.step.update((s) => s + 1);
  }

  back(): void {
    this.step.update((s) => Math.max(0, s - 1));
  }

  submit(): void {
    if (this.form.invalid || this.cart.isEmpty()) return;
    this.submitting.set(true);

    const { comment, ...shipping } = this.shipping.getRawValue();
    this.orders
      .placeOrder({
        items: this.cart.items(),
        total: this.cart.total(),
        shipping,
        paymentMethod: this.payment.controls.method.value,
      })
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe((order) => {
        this.submitted = true;
        this.cart.clear();
        this.toast.success(`Buyurtma ${order.id} qabul qilindi!`);
        this.router.navigate(['/profile'], { queryParams: { tab: 'orders' } });
      });
  }

  hasUnsavedChanges(): boolean {
    return this.form.dirty && !this.submitted;
  }
}

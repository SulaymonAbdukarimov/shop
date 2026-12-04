import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { DEMO_CREDENTIALS } from '../../core/config/api.config';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { FormError } from '../../shared/components/form-error/form-error';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, FormError, Icon],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  /** ?returnUrl=/checkout — query param ham input bo'lib keladi */
  readonly returnUrl = input<string>('/');

  protected readonly loading = signal(false);
  protected readonly serverError = signal<string | null>(null);
  protected readonly showPassword = signal(false);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  fillDemo(): void {
    this.form.setValue({ ...DEMO_CREDENTIALS });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.serverError.set(null);

    this.auth
      .login(this.form.getRawValue())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (user) => {
          this.toast.success(`Xush kelibsiz, ${user.firstName}!`);
          this.router.navigateByUrl(this.returnUrl() || '/');
        },
        error: (err: HttpErrorResponse) => {
          this.serverError.set(
            err.status === 400 ? 'Login yoki parol noto‘g‘ri' : 'Server bilan bog‘lanib bo‘lmadi',
          );
        },
      });
  }
}

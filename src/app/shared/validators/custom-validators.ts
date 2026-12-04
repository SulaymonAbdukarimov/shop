import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /** O'zbekiston raqami: +998 XX XXX XX XX (bo'shliqlar ixtiyoriy) */
  static uzPhone(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const digits = String(control.value).replace(/\s|-/g, '');
    return /^\+998\d{9}$/.test(digits) ? null : { uzPhone: true };
  }

  /** Karta raqami: 16 ta raqam + Luhn algoritmi */
  static cardNumber(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const digits = String(control.value).replace(/\s/g, '');
    if (!/^\d{16}$/.test(digits)) return { cardNumber: true };

    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
      let d = Number(digits[digits.length - 1 - i]);
      if (i % 2 === 1) {
        d *= 2;
        if (d > 9) d -= 9;
      }
      sum += d;
    }
    return sum % 10 === 0 ? null : { cardNumber: true };
  }

  /** MM/YY formatida va muddati o'tmagan bo'lishi kerak */
  static expiryDate(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(control.value);
    if (!match) return { expiryFormat: true };

    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    const lastDay = new Date(year, month, 0, 23, 59, 59);
    return lastDay >= new Date() ? null : { expired: true };
  }

  /** Bo'shliqlardan iborat qiymatni rad etadi */
  static notBlank(control: AbstractControl): ValidationErrors | null {
    return typeof control.value === 'string' && control.value.length && !control.value.trim()
      ? { blank: true }
      : null;
  }

  static minWords(min: number): ValidatorFn {
    return (control) => {
      if (!control.value) return null;
      const words = String(control.value).trim().split(/\s+/).length;
      return words >= min ? null : { minWords: { required: min, actual: words } };
    };
  }
}

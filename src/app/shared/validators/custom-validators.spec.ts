import { FormControl } from '@angular/forms';
import { CustomValidators } from './custom-validators';

describe('CustomValidators', () => {
  it('uzPhone', () => {
    expect(CustomValidators.uzPhone(new FormControl('+998 90 123 45 67'))).toBeNull();
    expect(CustomValidators.uzPhone(new FormControl('+99890123'))).toEqual({ uzPhone: true });
    expect(CustomValidators.uzPhone(new FormControl('901234567'))).toEqual({ uzPhone: true });
  });

  it('cardNumber (Luhn)', () => {
    expect(CustomValidators.cardNumber(new FormControl('4242 4242 4242 4242'))).toBeNull();
    expect(CustomValidators.cardNumber(new FormControl('4242 4242 4242 4241'))).toEqual({
      cardNumber: true,
    });
    expect(CustomValidators.cardNumber(new FormControl('1234'))).toEqual({ cardNumber: true });
  });

  it('expiryDate', () => {
    expect(CustomValidators.expiryDate(new FormControl('12/99'))).toBeNull();
    expect(CustomValidators.expiryDate(new FormControl('01/20'))).toEqual({ expired: true });
    expect(CustomValidators.expiryDate(new FormControl('13/30'))).toEqual({ expiryFormat: true });
  });

  it('minWords', () => {
    const validator = CustomValidators.minWords(2);
    expect(validator(new FormControl('Ali Valiyev'))).toBeNull();
    expect(validator(new FormControl('Ali'))).toEqual({ minWords: { required: 2, actual: 1 } });
  });
});

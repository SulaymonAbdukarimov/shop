import { DiscountPricePipe } from './discount-price.pipe';
import { TruncatePipe } from './truncate.pipe';
import { TimeAgoPipe } from './time-ago.pipe';

describe('Pipes', () => {
  it('DiscountPricePipe', () => {
    const pipe = new DiscountPricePipe();
    expect(pipe.transform(200, 25)).toBe(150);
    expect(pipe.transform(200, 0)).toBe(200);
  });

  it('TruncatePipe', () => {
    const pipe = new TruncatePipe();
    expect(pipe.transform('Hello world', 5)).toBe('Hello…');
    expect(pipe.transform('Hi', 5)).toBe('Hi');
    expect(pipe.transform(null)).toBe('');
  });

  it('TimeAgoPipe', () => {
    const pipe = new TimeAgoPipe();
    expect(pipe.transform(new Date())).toBe('hozirgina');
    expect(pipe.transform(new Date(Date.now() - 3 * 86400_000))).toBe('3 kun oldin');
  });
});

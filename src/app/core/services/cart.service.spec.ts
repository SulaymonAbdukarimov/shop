import { TestBed } from '@angular/core/testing';
import { CartProduct } from '../models/cart.model';
import { CartService, finalPrice } from './cart.service';

const phone: CartProduct = {
  id: 1,
  title: 'Phone',
  price: 100,
  discountPercentage: 10,
  thumbnail: '',
  stock: 5,
};
const cable: CartProduct = {
  id: 2,
  title: 'Cable',
  price: 20,
  discountPercentage: 0,
  thumbnail: '',
  stock: 50,
};

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('mahsulot qo‘shadi va sonini hisoblaydi', () => {
    service.add(phone);
    service.add(cable, 2);
    expect(service.count()).toBe(3);
    expect(service.items().length).toBe(2);
  });

  it('bir xil mahsulot qo‘shilsa quantity oshadi, lekin stock dan oshmaydi', () => {
    service.add(phone, 3);
    service.add(phone, 10);
    expect(service.items()[0].quantity).toBe(5);
  });

  it('chegirma bilan subtotal hisoblaydi', () => {
    service.add(phone, 2); // 90 * 2
    expect(service.subtotal()).toBe(180);
    expect(service.shipping()).toBe(0); // 100$ dan yuqori — bepul
  });

  it('kichik summaga yetkazish narxi qo‘shiladi', () => {
    service.add(cable); // 20
    expect(service.shipping()).toBe(9.99);
    expect(service.total()).toBe(29.99);
  });

  it('promo kodni qo‘llaydi', () => {
    service.add(cable, 10); // 200
    expect(service.applyPromo('wrong')).toBe(false);
    expect(service.applyPromo(' junior10 ')).toBe(true);
    expect(service.promoDiscount()).toBe(20);
    expect(service.total()).toBe(180);
  });

  it('quantity 0 bo‘lsa mahsulot o‘chiriladi', () => {
    service.add(cable);
    service.updateQuantity(2, 0);
    expect(service.isEmpty()).toBe(true);
  });

  it('finalPrice to‘g‘ri yaxlitlaydi', () => {
    expect(finalPrice(9.99, 12.5)).toBe(8.74);
  });
});

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('authGuard', () => {
  const run = () =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url: '/checkout' } as RouterStateSnapshot),
    );

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideHttpClient()] });
  });

  it('kirmagan foydalanuvchini /login ga yuboradi', () => {
    const result = run() as UrlTree;
    expect(result.toString()).toBe('/login?returnUrl=%2Fcheckout');
  });

  it('kirgan foydalanuvchini o‘tkazadi', () => {
    vi.spyOn(TestBed.inject(AuthService), 'isLoggedIn').mockReturnValue(true);
    expect(run()).toBe(true);
  });
});

import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, retry, throwError, timer } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

/**
 * Markazlashgan xatolarni ushlash:
 *  - tarmoq / 5xx xatolarida GET so'rovni 2 marta qayta urinadi
 *  - 401 bo'lsa foydalanuvchini chiqarib yuboradi
 *  - boshqa xatolarni toast orqali ko'rsatadi
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);
  const auth = inject(AuthService);

  return next(req).pipe(
    retry({
      count: req.method === 'GET' ? 2 : 0,
      delay: (error: HttpErrorResponse, attempt) => {
        if (error.status === 0 || error.status >= 500) return timer(attempt * 500);
        return throwError(() => error);
      },
    }),
    catchError((error: HttpErrorResponse) => {
      // Login sahifasidagi 400 xatoni komponentning o'zi ko'rsatadi
      const isLogin = req.url.includes('/auth/login');

      if (error.status === 401 && !isLogin) {
        auth.logout();
        toast.error('Sessiya tugadi. Qaytadan kiring.');
      } else if (error.status === 0) {
        toast.error('Internet aloqasi yo‘q yoki server javob bermayapti.');
      } else if (error.status === 404) {
        toast.error('Ma’lumot topilmadi.');
      } else if (!isLogin) {
        toast.error(error.error?.message ?? 'Kutilmagan xatolik yuz berdi.');
      }
      return throwError(() => error);
    }),
  );
};

import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { NbToastrService } from '@nebular/theme';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { TokenStorageService } from '../../services/token-storage.service';
import { LanguageService } from '../../services/language.service';

// Functional HTTP interceptor: attaches Authorization, language and credential flags
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const toastr = inject(NbToastrService);
  const tokenStorage = inject(TokenStorageService);
  const langService = inject(LanguageService);
  const storedToken = tokenStorage.getAccessToken() || tokenStorage.getRefreshToken();

  const language = langService.getAcceptLanguageHeader();

  const headers: Record<string, string> = {
    'X-Requested-With': 'XMLHttpRequest',
    'Accept-Language': language,
  };

  if (storedToken && !request.headers.has('Authorization')) {
    headers['Authorization'] = `Bearer ${storedToken}`;
  }

  const enhanced = request.clone({
    setHeaders: headers,
    withCredentials: true,
  });

  const isMutation = /^(POST|PUT|PATCH|DELETE)$/i.test(request.method);
  const silentToast = request.headers.has('X-Silent-Toast');
  const hasLayout = typeof document !== 'undefined' && !!document.querySelector('nb-layout');

  return next(enhanced).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        if (isMutation && !silentToast && hasLayout) {
          const msg = event.headers?.get('X-Toast-Message') || 'Операция выполнена успешно';
          toastr.success(msg, 'Успешно', { duration: 3000 });
        }
      }
    }),
    catchError((error: HttpErrorResponse) => {
      let message = 'Произошла ошибка. Повторите попытку позже.';
      switch (error.status) {
        case 0:
          message = 'Нет соединения с сервером.';
          break;
        case 400:
          message = 'Некорректный запрос.';
          break;
        case 401:
          message = 'Не авторизовано. Выполните вход.';
          break;
        case 403:
          message = 'Доступ запрещён.';
          break;
        case 404:
          message = 'Ресурс не найден.';
          break;
        case 422:
          message = 'Ошибка валидации данных.';
          break;
        case 500:
          message = 'Внутренняя ошибка сервера.';
          break;
      }
      if (!silentToast && hasLayout) {
        toastr.danger(message, 'Ошибка', { duration: 5000 });
      }
      return throwError(() => error);
    })
  );
};



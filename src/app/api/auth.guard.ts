// import { inject } from '@angular/core';
// import { CanActivateFn, Router } from '@angular/router';

// export const authGuard: CanActivateFn = () => {
//   const token =
//     sessionStorage.getItem('auth_refresh_token') ||
//     localStorage.getItem('auth_refresh_token');

//   return token ? true : inject(Router).createUrlTree(['/login']);
// };

import { inject } from '@angular/core';
import { CanActivateFn, CanActivateChildFn, Router } from '@angular/router';
import { TokenStorageService } from '../services/token-storage.service';

const check = (state: { url: string }) => {
  const router = inject(Router);
  const storage = inject(TokenStorageService);

  if (storage.isSessionValid()) return true;

  storage.clear();
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

export const authGuard: CanActivateFn & CanActivateChildFn = (_route, state) =>
  check(state);

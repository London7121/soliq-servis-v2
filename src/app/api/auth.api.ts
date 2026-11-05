// import { Injectable, inject } from '@angular/core';
// import { HttpClient, HttpResponse } from '@angular/common/http';
// import { ApiClient } from './http';
// import { AuthResponse, LoginRequest, RefreshRequest } from './types';

// @Injectable({ providedIn: 'root' })
// export class AuthApi {
//   private readonly api = inject(ApiClient);
//   private readonly http = inject(HttpClient);
//   private readonly baseUrl = '/api/v1';

//   login(payload: any) {
//     return this.api.post<AuthResponse>('/auth/login', payload);
//   }

//   // Raw login for non-JSON responses; checks HTTP status without parsing
//   loginRaw(payload: LoginRequest) {
//     return this.http.post(this.baseUrl + '/auth/login', payload, { observe: 'response', responseType: 'text' });
//   }

//   refresh(payload: RefreshRequest) {
//     return this.api.post<AuthResponse>('/auth/refresh', payload);
//   }

//   logout() {
//     return this.api.post<void>('/auth/logout', {});
//   }
// }


import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { ApiClient } from './http';
import { AuthResponse, LoginRequest, RefreshRequest } from './types';

@Injectable({ providedIn: 'root' })
export class AuthApi {
  private readonly api = inject(ApiClient);
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiUrl;

  login(payload: any) {
    return this.api.post<AuthResponse>('/auth/login', payload);
  }

  loginRaw(payload: LoginRequest) {
    return this.http.post(
      `${this.baseUrl}/auth/login`,
      payload,
      { observe: 'response', responseType: 'text' }
    );
  }

  refresh(payload: RefreshRequest) {
    return this.api.post<AuthResponse>('/auth/refresh', payload);
  }

  logout() {
    return this.api.post<void>('/auth/logout', {});
  }
}

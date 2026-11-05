// import { Injectable } from '@angular/core';

// @Injectable({ providedIn: 'root' })
// export class TokenStorageService {
//   private readonly ACCESS_KEY = 'auth_access_token';
//   private readonly REFRESH_KEY = 'auth_refresh_token';
//   private readonly REMEMBER_KEY = 'auth_remember_me';

//   setTokens(accessToken: string, refreshToken?: string, remember = false): void {
//     if (remember) localStorage.setItem(this.REMEMBER_KEY, '1'); else localStorage.removeItem(this.REMEMBER_KEY);
//     const storage = remember ? localStorage : sessionStorage;
//     storage.setItem(this.ACCESS_KEY, accessToken);
//     if (refreshToken) storage.setItem(this.REFRESH_KEY, refreshToken);
//     // Cleanup from the other storage
//     const other = remember ? sessionStorage : localStorage;
//     other.removeItem(this.ACCESS_KEY);
//     other.removeItem(this.REFRESH_KEY);
//   }

//   getAccessToken(): string | null {
//     return sessionStorage.getItem(this.ACCESS_KEY) || localStorage.getItem(this.ACCESS_KEY);
//   }

//   getRefreshToken(): string | null {
//     return sessionStorage.getItem(this.REFRESH_KEY) || localStorage.getItem(this.REFRESH_KEY);
//   }

//   clear(): void {
//     sessionStorage.removeItem(this.ACCESS_KEY);
//     sessionStorage.removeItem(this.REFRESH_KEY);
//     localStorage.removeItem(this.ACCESS_KEY);
//     localStorage.removeItem(this.REFRESH_KEY);
//     localStorage.removeItem(this.REMEMBER_KEY);
//   }
// }

import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private readonly ACCESS_KEY = 'auth_access_token';
  private readonly REFRESH_KEY = 'auth_refresh_token'; // bu yerda aslida sessionId turadi
  private readonly EXP_KEY = 'auth_expires_at';
  private readonly REMEMBER_KEY = 'auth_remember_me';

  /**
   * @param accessToken  access token (sizda hozircha bo'sh)
   * @param refreshToken sessionId yoki refresh token
   * @param remember     true bo'lsa localStorage, aks holda sessionStorage
   * @param expiresAt    API qaytargan expiresAt (sekundlarda)
   */
  setTokens(
    accessToken: string,
    refreshToken?: string,
    remember = false,
    expiresAt?: number,
  ): void {
    if (remember) localStorage.setItem(this.REMEMBER_KEY, '1');
    else localStorage.removeItem(this.REMEMBER_KEY);

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(this.ACCESS_KEY, accessToken);
    if (refreshToken) storage.setItem(this.REFRESH_KEY, refreshToken);
    if (expiresAt) storage.setItem(this.EXP_KEY, String(expiresAt));

    // Ikkinchi storage'dan eski qiymatlarni tozalaymiz
    const other = remember ? sessionStorage : localStorage;
    other.removeItem(this.ACCESS_KEY);
    other.removeItem(this.REFRESH_KEY);
    other.removeItem(this.EXP_KEY);
  }

  getAccessToken(): string | null {
    return (
      sessionStorage.getItem(this.ACCESS_KEY) ||
      localStorage.getItem(this.ACCESS_KEY)
    );
  }

  getRefreshToken(): string | null {
    return (
      sessionStorage.getItem(this.REFRESH_KEY) ||
      localStorage.getItem(this.REFRESH_KEY)
    );
  }

  getExpiresAt(): number {
    return Number(
      sessionStorage.getItem(this.EXP_KEY) ||
        localStorage.getItem(this.EXP_KEY) ||
        0,
    );
  }

  /** Sessiya mavjud va muddati tugamaganmi */
  isSessionValid(): boolean {
    const token = this.getRefreshToken();
    if (!token || token === 'undefined' || token === 'null') return false;

    const exp = this.getExpiresAt();
    return !!exp && exp * 1000 > Date.now();
  }

  clear(): void {
    sessionStorage.removeItem(this.ACCESS_KEY);
    sessionStorage.removeItem(this.REFRESH_KEY);
    sessionStorage.removeItem(this.EXP_KEY);
    localStorage.removeItem(this.ACCESS_KEY);
    localStorage.removeItem(this.REFRESH_KEY);
    localStorage.removeItem(this.EXP_KEY);
    localStorage.removeItem(this.REMEMBER_KEY);
  }
}

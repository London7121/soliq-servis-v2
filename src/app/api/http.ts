import { inject } from '@angular/core';
import { HttpClient, HttpContext, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface RequestOptions {
  params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>;
  headers?: HttpHeaders | Record<string, string>;
  context?: HttpContext;
  observe?: 'body';
  responseType?: 'json';
}

export class ApiClient {
  private readonly http = inject(HttpClient);
  // private readonly baseUrl = '/api/v1';
  private baseUrl = environment.apiUrl;
  // Allow overriding base for specific auth endpoints if needed
  setBaseUrl(base: string) { (this as any).baseUrl = base; }


  get<T>(url: string, options: RequestOptions = {}): Observable<T> {
    const opts: { params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>; headers?: HttpHeaders | Record<string, string>; context?: HttpContext; observe: 'body'; responseType: 'json' } = {
      ...(options as any),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.get<T>(this.baseUrl + url, opts);
  }

  post<T>(url: string, body: unknown, options: RequestOptions = {}): Observable<T> {
    const opts: { params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>; headers?: HttpHeaders | Record<string, string>; context?: HttpContext; observe: 'body'; responseType: 'json' } = {
      ...(options as any),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.post<T>(this.baseUrl + url, body, opts);
  }

  put<T>(url: string, body: unknown, options: RequestOptions = {}): Observable<T> {
    const opts: { params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>; headers?: HttpHeaders | Record<string, string>; context?: HttpContext; observe: 'body'; responseType: 'json' } = {
      ...(options as any),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.put<T>(this.baseUrl + url, body, opts);
  }

  patch<T>(url: string, body: unknown, options: RequestOptions = {}): Observable<T> {
    const opts: { params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>; headers?: HttpHeaders | Record<string, string>; context?: HttpContext; observe: 'body'; responseType: 'json' } = {
      ...(options as any),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.patch<T>(this.baseUrl + url, body, opts);
  }

  delete<T>(url: string, options: RequestOptions = {}): Observable<T> {
    const opts: { params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>; headers?: HttpHeaders | Record<string, string>; context?: HttpContext; observe: 'body'; responseType: 'json' } = {
      ...(options as any),
      observe: 'body',
      responseType: 'json'
    };
    return this.http.delete<T>(this.baseUrl + url, opts);
  }
}



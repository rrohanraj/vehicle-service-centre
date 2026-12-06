import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, throwError } from 'rxjs';

/** Shared loading and error state. */
@Injectable({ providedIn: 'root' })
export class UiState {
  readonly pending = signal(0);
  readonly error = signal('');
}

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const ui = inject(UiState);
  ui.pending.update(n => n + 1);
  if (req.method !== 'GET') ui.error.set('');
  return next(req).pipe(
    catchError(err => {
      ui.error.set(err.error?.message ?? 'Cannot reach the server. Is the Spring Boot app running?');
      return throwError(() => err);
    }),
    finalize(() => ui.pending.update(n => n - 1)),
  );
};

/** All HttpClient calls go through this typed service. */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:8080/api';

  get<T>(path: string): Observable<T> { return this.http.get<T>(`${this.base}/${path}`); }
  post<T>(path: string, body: T): Observable<T> { return this.http.post<T>(`${this.base}/${path}`, body); }
  put<T>(path: string, body: T): Observable<T> { return this.http.put<T>(`${this.base}/${path}`, body); }
  patch<T>(path: string, body: object): Observable<T> { return this.http.patch<T>(`${this.base}/${path}`, body); }
  delete(path: string): Observable<void> { return this.http.delete<void>(`${this.base}/${path}`); }
}

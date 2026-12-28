import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { IUser } from '../model/user';

const AUTH_DATA = 'auth_data';

@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly _user = signal<IUser | null>(null);

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isLoggedOut = computed(() => this._user() === null);

  constructor() {
    const stored = localStorage.getItem(AUTH_DATA);
    if (stored) {
      this._user.set(JSON.parse(stored));
    }
  }

  async login(email: string, password: string): Promise<void> {
    const user = await firstValueFrom(this.http.post<IUser>('/api/login', { email, password }));
    this._user.set(user);
    localStorage.setItem(AUTH_DATA, JSON.stringify(user));
  }

  async logout(): Promise<void> {
    this._user.set(null);
    localStorage.removeItem(AUTH_DATA);
    await this.router.navigateByUrl('/login');
  }
}

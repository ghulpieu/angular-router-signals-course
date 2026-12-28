import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth-service';
import { NgLogo } from '../shared/ng-logo/ng-logo';

@Component({
  selector: 'login',
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  imports: [FormField, NgLogo],
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected readonly model = signal({
    email: 'test@angular-university.io',
    password: 'test',
  });

  protected readonly loginForm = form(this.model, (s) => {
    required(s.email, { message: 'Email is required' });
    email(s.email, { message: 'Invalid email' });
    required(s.password, { message: 'Password is required' });
  });

  async login(): Promise<void> {
    await submit(this.loginForm, async () => {
      await this.auth.login(this.model().email, this.model().password);
      const { returnUrl } = this.router.lastSuccessfulNavigation()?.extras.state ?? {};
      console.log('returnUrl:', returnUrl);
      await this.router.navigateByUrl(returnUrl, { replaceUrl: true });
    });
  }
}

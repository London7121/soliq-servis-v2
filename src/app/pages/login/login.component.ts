// import { Component, inject } from '@angular/core';
// import { Router } from '@angular/router';
// import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { AuthApi } from '../../api/auth.api';
// import { TokenStorageService } from '../../services/token-storage.service';
// import { finalize, take } from 'rxjs/operators';
// import { TranslateModule } from '@ngx-translate/core';
// import { PasswordModule } from 'primeng/password';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule, TranslateModule, PasswordModule],
//   templateUrl: './login.component.html',
//   styleUrl: './login.component.css',
// })
// export class LoginComponent {
//   private fb = inject(FormBuilder);
//   private router = inject(Router);
//   private authApi = inject(AuthApi);
//   private tokenStorage = inject(TokenStorageService);

//   loading = false;

//   form = this.fb.group({
//     username: ['', [Validators.required]],
//     password: ['', [Validators.required]],
//   });

//   // Геттеры для удобного доступа к полям формы
//   get username() {
//     return this.form.get('username');
//   }
//   get password() {
//     return this.form.get('password');
//   }

//   // Методы для проверки ошибок валидации
//   getUsernameError(): string {
//     const field = this.username;
//     if (field?.errors && field.touched) {
//       if (field.errors['required']) return 'Логин обязателен';
//     }
//     return '';
//   }

//   getPasswordError(): string {
//     const field = this.password;
//     if (field?.errors && field.touched) {
//       if (field.errors['required']) return 'Пароль обязателен';
//     }
//     return '';
//   }

//   // Проверка валидности поля
//   isFieldInvalid(fieldName: string): boolean {
//     const field = this.form.get(fieldName);
//     return !!(field && field.invalid && field.touched);
//   }

//   // Проверка валидности поля с ошибками
//   isFieldValid(fieldName: string): boolean {
//     const field = this.form.get(fieldName);
//     return !!(field && field.valid && field.touched);
//   }

//   // submit() { this.login(); }

//   login(): void {
//     if (this.form.invalid || this.loading) {
//       this.form.markAllAsTouched();
//       return;
//     }
//     this.loading = true;
//     const credentials = this.form.getRawValue() as {
//       username: string;
//       password: string;
//     };

//     this.authApi
//       .loginRaw(credentials)
//       .pipe(
//         take(1),
//         finalize(() => {
//           this.loading = false;
//         }),
//       )
//       .subscribe({
//         next: (resp) => {
//           if (resp.status !== 200) {
//             return;
//           }

//           try {
//             const body =
//               typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body;

//             const sessionId = body?.data?.sessionId;

//             if (!sessionId) {
//               console.error('sessionId topilmadi', body);
//               return;
//             }

//             // Token/sessionni AVVAL saqlaymiz
//             this.tokenStorage.setTokens('', sessionId, true);

//             // Keyin admin route'ga o'tamiz
//             this.router
//               .navigateByUrl('/admin/news-list', { replaceUrl: true })
//               .then((success) => {
//                 if (success) {
//                   // Route'ga kirgandan KEYIN bir marta reload
//                   // window.location.reload();
//                 }
//               });
//           } catch (error) {
//             console.error('Login response parse error:', error);
//           }
//         },
//         error: (err) => {
//           if (err?.status === 200) {
//             this.navigateToAdmin();
//           }
//         },
//       });
//   }

//   private navigateToAdmin(): void {
//     this.router.navigateByUrl('/admin/news-list', { replaceUrl: true });
//   }
// }

import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthApi } from '../../api/auth.api';
import { TokenStorageService } from '../../services/token-storage.service';
import { finalize, take } from 'rxjs/operators';
import { TranslateModule } from '@ngx-translate/core';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, TranslateModule, PasswordModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authApi = inject(AuthApi);
  private tokenStorage = inject(TokenStorageService);

  loading = false;

  form = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
    remember: [false], // HTML'ga checkbox qo'shsangiz ishlaydi: formControlName="remember"
  });

  get username() {
    return this.form.get('username');
  }
  get password() {
    return this.form.get('password');
  }

  getUsernameError(): string {
    const field = this.username;
    if (field?.errors && field.touched) {
      if (field.errors['required']) return 'Логин обязателен';
    }
    return '';
  }

  getPasswordError(): string {
    const field = this.password;
    if (field?.errors && field.touched) {
      if (field.errors['required']) return 'Пароль обязателен';
    }
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  isFieldValid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.valid && field.touched);
  }

  login(): void {
    if (this.form.invalid || this.loading) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;

    const { username, password, remember } = this.form.getRawValue();
    const credentials = { username: username!, password: password! };

    this.authApi
      .loginRaw(credentials)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        }),
      )
      .subscribe({
        next: (resp) => {
          if (resp.status !== 200) {
            return;
          }

          try {
            const body =
              typeof resp.body === 'string' ? JSON.parse(resp.body) : resp.body;

            const sessionId = body?.data?.sessionId;
            const expiresAt = body?.data?.expiresAt;

            if (!sessionId || !expiresAt) {
              console.error('sessionId yoki expiresAt topilmadi', body);
              return;
            }

            // Avval saqlaymiz
            this.tokenStorage.setTokens('', sessionId, !!remember, expiresAt);

            // Keyin avvalgi sahifaga yoki admin'ga o'tamiz
            this.navigateToTarget();
          } catch (error) {
            console.error('Login response parse error:', error);
          }
        },
        error: (err) => {
          if (err?.status === 200) {
            this.navigateToTarget();
          }
        },
      });
  }

  private navigateToTarget(): void {
    const returnUrl =
      this.route.snapshot.queryParamMap.get('returnUrl') || '/admin/news-list';

    // Faqat ichki yo'llarga ruxsat beramiz (open redirect'dan himoya)
    const safeUrl =
      returnUrl.startsWith('/') && !returnUrl.startsWith('//')
        ? returnUrl
        : '/admin/news-list';

    this.router.navigateByUrl(safeUrl, { replaceUrl: true }).then((success) => {
      if (success) {
        // Admin panel ochilgandan keyin bir marta reload
        window.location.reload();
      }
    });
  }
}

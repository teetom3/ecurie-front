import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  isLogin = true;
  email = '';
  password = '';
  nomEcurie = '';
  loading = false;
  message = '';
  messageType = '';

  constructor(
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  toggleMode(): void {
    this.isLogin = !this.isLogin;
    this.message = '';
  }

  submit(): void {
    if (!this.email || !this.password) {
      this.showMessage('Remplissez tous les champs', 'error');
      return;
    }

    this.loading = true;

    if (this.isLogin) {
      this.apiService.login({ email: this.email, password: this.password }).subscribe({
        next: (response) => {
          this.authService.login(response.token, response.userId, response.nomEcurie);
          this.router.navigate(['/ecurie']);
        },
        error: (err) => {
          this.showMessage(err.error || 'Erreur de connexion', 'error');
          this.loading = false;
        }
      });
    } else {
      if (!this.nomEcurie) {
        this.showMessage('Entrez un nom d\'écurie', 'error');
        this.loading = false;
        return;
      }

      this.apiService.signup({
        email: this.email,
        password: this.password,
        nomEcurie: this.nomEcurie
      }).subscribe({
        next: (response) => {
          this.authService.login(response.token, response.userId, response.nomEcurie);
          this.router.navigate(['/ecurie']);
        },
        error: (err) => {
          this.showMessage(err.error || 'Erreur d\'inscription', 'error');
          this.loading = false;
        }
      });
    }
  }

  private showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
  }
}

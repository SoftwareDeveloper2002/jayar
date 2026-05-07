import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username: string = '';
  password: string = '';

  errorMessage: string = '';
  successMessage: string = '';

  users: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUsers();
  }

  // Fetch users from assets/users.json
  loadUsers() {
    this.http.get<any[]>('/users.json').subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('Failed to load users.json', err);
      },
    });
  }
  login() {
    const user = this.users.find(
      (u) =>
        u.username === this.username &&
        u.password === this.password
    );

    if (user) {
      this.successMessage = 'Login successful!';
      this.errorMessage = '';

      console.log('Logged in user:', user);

      localStorage.setItem('user', JSON.stringify(user));
      this.router.navigate(['/dashboard']);
    } else {
      this.errorMessage = 'Invalid username or password';
      this.successMessage = '';
    }
  }
}

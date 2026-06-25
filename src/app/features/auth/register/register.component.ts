import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  name = '';
  email = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  register() {
      console.log('REGISTER CLICKED');

    this.http.post('http://127.0.0.1:8000/api/auth/register', {
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        console.log('REGISTER SUCCESS:', response);
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('REGISTER ERROR:', err);
        alert('Error register');
      }
    });
  }
}
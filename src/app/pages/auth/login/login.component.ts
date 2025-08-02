import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private auth: AuthService, private router: Router) { }

  onSubmit() {
    //logique de login
    console.log('Email:', this.email);
    console.log('Password', this.password);
    this.auth.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Token : ', response.token);
        localStorage.setItem('token', response.token);
        Swal.fire({
          title: 'Connexion réussie',
          text: 'Bienvenu sur AgriLink.',
          icon: 'success',
          confirmButtonText: 'OK',
          confirmButtonColor: '#38b000', // Ajoutez cette ligne
          buttonsStyling: true
        }).then(() => {
          // Redirect to login page or perform any other action
          this.router.navigate(['/dashboard']);
        });

      },
      error: (error: Error) => {
        console.error('Login failed', error);
        this.errorMessage = error.message;
      }
    });
  }
}

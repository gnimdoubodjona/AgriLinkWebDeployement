import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  //email, nom, prenoms , role, mot_de_passe
  roles: any[] = [];

  registerData = {
    email: '',
    nom: '',
    prenoms: '',
    role: '',
    mot_de_passe: '',
    confirmer_mot_de_passe: '',
  }


  constructor(private authService: AuthService) { }

  get motDePasseVerification() {
    return (
      this.registerData.mot_de_passe && this.registerData.confirmer_mot_de_passe && this.registerData.mot_de_passe !== this.registerData.confirmer_mot_de_passe
    );
  }

  loadRoles(): void {
    this.authService.role().subscribe({
      next: (data) => {
        this.roles = data;
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      }
    })
  }

  ngOnInit() {
    this.loadRoles();
  }

  onSubmit(): void {

    if (this.motDePasseVerification) {
      console.error('Les mots de passe ne correspondent pas.');
      return;
    }

    this.authService.register(
      this.registerData.email,
      this.registerData.role,
      this.registerData.nom,
      this.registerData.prenoms,
      this.registerData.mot_de_passe
    ).subscribe({
      next: (data) => {
        console.log('Inscription réussite : ', data);
        // Optionally, redirect or show a success message
        Swal.fire({
          title: 'Inscription réussie',
          text: 'Vous pouvez maintenant vous connecter.',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => {
          // Redirect to login page or perform any other action
        });
      },
      error: (error) => {
        console.error('Erreur lors de l inscription:', error);
        // Optionally, show an error message
      }
    });
  }


  // Dans votre composant TypeScript
  getPasswordStrength(): number {
    if (!this.registerData.mot_de_passe) return 0;

    const password = this.registerData.mot_de_passe;
    let strength = 0;

    // Longueur minimale
    if (password.length >= 8) strength += 25;

    // Contient des chiffres
    if (/\d/.test(password)) strength += 25;

    // Contient des lettres minuscules et majuscules
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;

    // Contient des caractères spéciaux
    if (/[^a-zA-Z0-9]/.test(password)) strength += 25;

    return Math.min(strength, 100); // Ne pas dépasser 100%
  }

  getPasswordStrengthClass(): string {
    const strength = this.getPasswordStrength();

    if (strength < 40) return 'weak';
    if (strength < 70) return 'medium';
    return 'strong';
  }

  // Méthode pour basculer la visibilité du mot de passe
  togglePasswordVisibility(fieldId: string): void {
    const field = document.getElementById(fieldId) as HTMLInputElement;
    if (field) {
      field.type = field.type === 'password' ? 'text' : 'password';

      // Trouver l'icône dans le même groupe d'input
      const icon = field.parentElement?.querySelector('.toggle-password i');
      if (icon) {
        icon.classList.toggle('bi-eye');
        icon.classList.toggle('bi-eye-slash');
      }
    }
  }


}



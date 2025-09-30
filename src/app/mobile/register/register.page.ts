import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, AlertController, IonIcon } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AuthFormComponent, Field } from '../../components/auth-form/auth-form.component';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    ReactiveFormsModule,
    AppHeaderComponent,
    AuthFormComponent,
    IonIcon
  ]
})
export class RegisterPage {
  registerForm: FormGroup;
  private fb = inject(FormBuilder);
  private alertCtrl = inject(AlertController);

  registerFields: Field[] = [
    { type: 'input', placeholder: 'Votre nom', formControlName: 'nom', inputType: 'text' },
    { type: 'input', placeholder: 'Votre prénom', formControlName: 'prenom', inputType: 'text' },
    { type: 'input', placeholder: 'votremail@gmail.com', formControlName: 'email', inputType: 'email' },
    { 
      type: 'select', 
      placeholder: 'Profession', 
      formControlName: 'profession', 
      options: ['Étudiant', 'Ingénieur', 'Médecin', 'Autre'] 
    },
    { 
      type: 'select', 
      placeholder: 'Votre pays', 
      formControlName: 'pays', 
      options: ['Mali', 'Sénégal', 'France', 'Canada'] 
    },
    { 
      type: 'phone', 
      placeholder: 'Votre numéro de téléphone', 
      formControlName: 'telephone', 
      countryCodeFormControlName: 'countryCode', 
      countryCodes: ['+223', '+221', '+33', '+1'] 
    },
    { type: 'input', placeholder: 'Votre mot de passe', formControlName: 'password', inputType: 'password' },
    { type: 'input', placeholder: 'Confirmer le mot de passe', formControlName: 'confirmPassword', inputType: 'password' },
  ];

  registerErrors = {
    nom: 'Le nom est obligatoire.',
    prenom: 'Le prénom est obligatoire.',
    email: 'Entrez un email valide.',
    profession: 'Sélectionnez votre profession.',
    pays: 'Sélectionnez votre pays.',
    telephone: 'Numéro de téléphone obligatoire.',
    password: 'Mot de passe obligatoire (min. 6 caractères).',
    confirmPassword: 'Confirmation obligatoire.',
    countryCode: 'L\'indicatif pays est obligatoire.'
  };

  constructor() {
    this.registerForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      profession: ['', Validators.required],
      pays: ['', Validators.required],
      countryCode: ['+223', Validators.required],
      telephone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  get passwordMismatch(): boolean {
    const pwd = this.registerForm.get('password')?.value;
    const confirm = this.registerForm.get('confirmPassword')?.value;
    const touched = this.registerForm.get('confirmPassword')?.touched;
    return !!(touched && pwd !== confirm);
  }

  isInvalid(controlName: string): boolean {
    const control = this.registerForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  async onRegister() {
    if (this.registerForm.valid && !this.passwordMismatch) {
      const { prenom, nom } = this.registerForm.value;
      const alert = await this.alertCtrl.create({
        header: 'Succès',
        message: `Inscription réussie pour <b>${prenom} ${nom}</b> !`,
        buttons: ['OK'],
      });
      await alert.present();
    } else {
      this.registerForm.markAllAsTouched();
      const alert = await this.alertCtrl.create({
        header: 'Erreur',
        message: this.passwordMismatch
          ? 'Les mots de passe ne correspondent pas.'
          : 'Veuillez corriger les erreurs avant de continuer.',
        buttons: ['OK'],
      });
      await alert.present();
    }
  }
}

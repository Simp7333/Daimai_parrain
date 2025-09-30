import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, AlertController, IonImg, IonIcon } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { Field, AuthFormComponent } from '../../components/auth-form/auth-form.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonIcon, IonImg, 
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    ReactiveFormsModule,
    AppHeaderComponent,
    AuthFormComponent
  ]
})
export class LoginPage {
  loginForm: FormGroup;
  private fb = inject(FormBuilder);
  private alertCtrl = inject(AlertController);

  // ⚡ Typage littéral 'input' respecté
  loginFields: Field[] = [
    { type: 'input', placeholder: 'Votre email', formControlName: 'email', inputType: 'email' },
    { type: 'input', placeholder: 'Votre mot de passe', formControlName: 'password', inputType: 'password' }
  ];

  loginErrors = {
    email: 'Email obligatoire.',
    password: 'Mot de passe obligatoire.'
  };

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.loginForm.get(controlName);
    return !!(control && control.invalid && control.touched);
  }

  async onLogin() {
    if (this.loginForm.valid) {
      const { email } = this.loginForm.value;
      const alert = await this.alertCtrl.create({
        header: 'Connexion',
        message: `Bienvenue <b>${email}</b> !`,
        buttons: ['OK'],
      });
      await alert.present();
    } else {
      this.loginForm.markAllAsTouched();
      const alert = await this.alertCtrl.create({
        header: 'Erreur',
        message: 'Veuillez remplir tous les champs correctement.',
        buttons: ['OK'],
      });
      await alert.present();
    }
  }
}

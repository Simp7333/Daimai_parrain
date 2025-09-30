import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-screen',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './screen-page.page.html',
  styleUrls: ['./screen-page.page.scss']
})
export class ScreenPage {
  private router = inject(Router);

  constructor() {}

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}

import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './start-page.page.html',
  styleUrls: ['./start-page.page.scss']
})
export class StartPage {
  private router = inject(Router);
  constructor() {}

  goToScreen() {
    console.log('Retour vers /screen');
    this.router.navigate(['/screen']);
  }


  logClick() {
    console.log('Bouton retour cliqué (template)');
    return false;
  }
}

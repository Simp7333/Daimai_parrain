import { Component, Input, ViewEncapsulation } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './app-footer.component.html',
  styleUrls: ['./app-footer.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AppFooterComponent {
  @Input()  navigationItems = [
    { id: 'dashboard', label: 'Accueil', icon: 'home-outline', isActive: true },
    { id: 'parrainage', label: 'Parrainage', icon: 'heart-outline', isActive: false },
    { id: 'suivi', label: 'Suivi', icon: 'document-text-outline', isActive: false },
    { id: 'histPay', label: 'Paiement', icon: 'card-outline', isActive: false },
    { id: 'rapport', label: 'Rapport', icon: 'document-outline', isActive: false },
  ];
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardHeader, IonCardTitle } from '@ionic/angular/standalone';
import { IonCard, IonCardContent, IonImg, IonButton, IonList, IonItem, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AppFooterComponent } from '../../components/footer/app-footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    IonCard, IonCardHeader, IonCardContent, IonCardTitle, IonImg, IonButton, IonList, IonItem, IonIcon, IonLabel,
    IonContent, IonHeader, IonTitle, IonToolbar,
    CommonModule, FormsModule, AppHeaderComponent, AppFooterComponent
  ]
})
export class DashboardPage implements OnInit {

  sponsorshipData = [
    { label: 'Enfants parrainés', value: 3, icon: 'assets/icon/coeur.png', iconBg: '#e0f7fa' },
    { label: 'Dons ce mois', value: '120€', icon: 'assets/icon/favicon.png', iconBg: '#fce4ec' },
    { label: 'Total versé', value: '2 500€', icon: 'assets/icon/impact.png', iconBg: '#f3e5f5' },
  ];

  filteredChildren = [
  { id: 1, name: 'Aminata', image: 'assets/img/ebengroup.webp' },
  { id: 2, name: 'Moussa', image: 'assets/img/happ.webp' },
  { id: 3, name: 'Fatou', image: 'assets/img/Rectangle.png' }
  ];

 recentActivitiesData = [
  { title: 'nouveaux Bulletins recus', nbre: '+3', date: '01/09/2025', icon: 'document-text-outline' },
  { title: 'Paiement mensuel effectué', nbre: '75 000 fcfa', date: '15/08/2025', icon: 'card-outline' },
  { title: 'Photos activités partagées', nbre: '+3', date: '10/08/2025', icon: 'images-outline' },
];


  constructor(private router: Router) { }

  ngOnInit() {}

  goToChildDetail(child: any) {
    this.router.navigate(['/profile', child.id]);
  }

}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon, IonSearchbar, IonSelect, IonSelectOption, IonButton, IonBadge } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AppFooterComponent } from '../../components/footer/app-footer.component';

@Component({
  selector: 'app-rapport',
  templateUrl: './rapport.page.html',
  styleUrls: ['./rapport.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon,
    IonSearchbar, IonSelect, IonSelectOption, IonButton, IonBadge,
    CommonModule, FormsModule,
    AppHeaderComponent, AppFooterComponent
  ]
})
export class RapportPage implements OnInit {
  query = '';
  enfant = 'Tous';
  type = 'Tous';

  rapports = [
    {
      id: 1,
      titre: 'Rapport de présence-Mai 2024',
      details: 'Absence : 2 jours/22 • Aminata',
      date: '22/10/2025',
      tag: 'Présence',
      statut: 'Disponible'
    },
    {
      id: 2,
      titre: 'Photo d’activité-Mai 2024',
      details: 'Activité : Sport • Aminata',
      date: '22/10/2025',
      tag: 'Sport',
      statut: 'Disponible'
    },
    {
      id: 3,
      titre: 'Bulletin scolaire -2e trimestre',
      details: 'Aminata',
      date: '22/10/2025',
      tag: 'Bulletin',
      statut: 'Pas Disponible',
      note: 'Ce contenu nécessite une autorisation parentale ou de l’école avant d’être partagé. Nous respectons la confidentialité et le souhait des familles.'
    },
    {
      id: 4,
      titre: 'Rapport de présence-Mai 2024',
      details: 'Absence : 2 jours/22 • Aminata',
      date: '22/10/2025',
      tag: 'Présence',
      statut: 'Disponible'
    },
    {
      id: 5,
      titre: 'Reçu de dépense-Mai 2024',
      details: 'Achat : Fourniture scolaire • Aminata',
      date: '22/10/2025',
      tag: 'Reçu',
      statut: 'Disponible'
    }
  ];

  constructor() { }

  ngOnInit() {
    
  }

}

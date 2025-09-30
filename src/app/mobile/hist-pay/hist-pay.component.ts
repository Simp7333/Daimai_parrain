import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon, IonSelect, IonSelectOption, IonButton } 
from '@ionic/angular/standalone';
import { AppFooterComponent } from 'src/app/components/footer/app-footer.component';
import { AppHeaderComponent } from 'src/app/components/header/app-header.component';

@Component({
  selector: 'app-hist-pay',
  templateUrl: './hist-pay.component.html',
  styleUrls: ['./hist-pay.component.scss'],
  standalone: true,
    imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonIcon,
    IonSelect, IonSelectOption, IonButton,
    CommonModule, FormsModule,
    AppHeaderComponent, AppFooterComponent
]
})
export class HistPayComponent  implements OnInit {
  historiques = [
    {
      id: 1,
      titre: '405 000 FCFA',
      details: '22/10/2025    12:00',
      date: 'Aminata',
    },
    {
      id: 2,
      titre: '405 000 FCFA',
      details: '22/10/2025  12:00',
      date: 'Aminata',
    },
    {
      id: 3,
      titre: '405 000 FCFA',
      details: '22/10/2025  12:00',
      date: 'Aminata',
    },
    {
      id: 4,
      titre: '405 000 FCFA',
      details: '22/10/2025  12:00',
      date: 'Aminata',
    },
    {
      id: 5,
      titre: '405 000 FCFA',
      details: '22/10/2025  12:00',
      date: 'Aminata',
    }
  ];
  constructor() { }

  ngOnInit() {}

}

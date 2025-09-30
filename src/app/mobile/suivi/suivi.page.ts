import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AppFooterComponent } from '../../components/footer/app-footer.component';
import { DataTableComponent } from '../../components/data-table/data-table.component';

// Déclare le type avant la classe
type Kpi = {
  label: string;
  value: string;
  icon: string;
  bgColor: string;
};

@Component({
  selector: 'app-suivi',
  standalone: true,
  templateUrl: './suivi.page.html',
  styleUrls: ['./suivi.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonIcon, IonGrid, IonRow, IonCol,
    AppHeaderComponent, AppFooterComponent, DataTableComponent
  ]
})
export class SuiviPage {
  kpis: Kpi[] = [
    { label: 'Total contribué', value: '700.000 fCFA', icon: 'wallet', bgColor: '#e0f7fa' },
    { label: 'Dépenses réelles', value: '100.000 fCFA', icon: 'receipt', bgColor: '#fce4ec' },
    { label: 'Mois actifs', value: '13', icon: 'calendar', bgColor: '#f3e5f5' }
  ];

  evolution = [
    { mois: 'Janvier', contribue: '20.000 fCFA', depense: '10.000 fCFA' },
    { mois: 'Février', contribue: '20.000 fCFA', depense: '10.000 fCFA' },
    { mois: 'Mars', contribue: '20.000 fCFA', depense: '10.000 fCFA' },
    { mois: 'Avril', contribue: '20.000 fCFA', depense: '10.000 fCFA' },
    { mois: 'Mai', contribue: '20.000 fCFA', depense: '10.000 fCFA' },
    { mois: 'Juin', contribue: '20.000 fCFA', depense: '10.000 fCFA' }
  ];

  impact = [
    { value: '3', label: 'Enfants parrainés' },
    { value: '18', label: 'Mois d’éducation financé' },
    { value: '95%', label: 'Efficacité des dons' }
  ];

  repartition = [
    { item: 'Fourniture scolarité', montant: '20.000 fCFA', part: '20% du total' },
    { item: 'Fourniture scolarité', montant: '20.000 fCFA', part: '20% du total' },
    { item: 'Fourniture scolarité', montant: '20.000 fCFA', part: '20% du total' }
  ];
}



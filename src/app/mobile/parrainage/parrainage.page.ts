import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { IonLabel, IonSelect, IonSelectOption, IonButton, IonCard, IonCardTitle, IonImg } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AppFooterComponent } from '../../components/footer/app-footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-parrainage',
  templateUrl: './parrainage.page.html',
  styleUrls: ['./parrainage.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonLabel, IonSelect, IonSelectOption, IonButton, IonCard, IonCardTitle, IonImg,
    CommonModule, FormsModule,
    AppHeaderComponent, AppFooterComponent
  ]
})
export class ParrainagePage implements OnInit {

  childrenData: Array<{ id: number; name: string; image: string }> = [
    { id: 1, name: 'Aminata', image: 'assets/img/ebengroup.webp' },
    { id: 2, name: 'Moussa', image: 'assets/img/happ.webp' },
    { id: 3, name: 'Fatou', image: 'assets/img/Rectangle.png' }
  ];
  filteredChildren: Array<{ id: number; name: string; image: string }> = [...this.childrenData];
  filters = {
    genre: 'Pas de préférence',
    age: '4-9',
    pays: 'Mali',
    filleuls: 'Aucun'
  };

  constructor(private router: Router) {}

  ngOnInit() {}

  goToChildDetail(child: any) {
    this.router.navigate(['/profile', child.id]);
  }

  onFilterChange(filter: string, event: any) {
    this.applyFilters();
    // console.log(`Filtre ${filter} modifié:`, event.detail.value);
  }

  onSearch() {
    this.applyFilters();
    // console.log('Recherche avec filtres:', this.filters);
  }

  applyFilters() {
    // Ici, filtrage simple, à adapter selon la logique métier
    this.filteredChildren = [...this.childrenData];
  }

}

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonList, IonItem, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-data-table',
  standalone: true,
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
  imports: [CommonModule, IonList, IonItem, IonLabel]
})
export class DataTableComponent {
  @Input() columns: string[] = [];
  @Input() data: Array<Record<string, any>> = [];
}





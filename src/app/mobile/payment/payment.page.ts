import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonList, IonItem, IonLabel, IonInput, IonGrid, IonRow, IonCol, IonHeader, IonButtons, IonBackButton, IonTitle, IonIcon } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../components/header/app-header.component';
import { AppFooterComponent } from '../../components/footer/app-footer.component';
import { AppPaymentDetailsComponent } from '../../components/payment-details/app-payment-details.component';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonList, IonItem, IonLabel, IonInput, IonGrid, IonRow, IonCol, IonHeader, IonButtons, IonBackButton, IonTitle, IonIcon,
    AppHeaderComponent, AppFooterComponent,
    AppPaymentDetailsComponent
  ]
})
export class PaymentPage implements OnInit {
  paymentType: 'card' | 'mobilemoney' | 'paypal' = 'card';

  constructor() {}

  ngOnInit() {}

  setPaymentType(type: 'card' | 'mobilemoney' | 'paypal') {
    this.paymentType = type;
  }

  confirmPayment() {
    alert('Paiement confirmé via: ' + this.paymentType);
  }
}



import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardContent, IonLabel, IonInput, IonItem, IonList, IonGrid, IonRow, IonCol, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-payment-details',
  standalone: true,
  templateUrl: './app-payment-details.component.html',
  styleUrls: ['./app-payment-details.component.scss'],
  imports: [CommonModule, FormsModule, IonCard, IonCardContent, IonLabel, IonInput, IonItem, IonList, IonGrid, IonRow, IonCol, IonIcon]
})
export class AppPaymentDetailsComponent {
  @Input() amount: string = '';
  @Input() processingFee: string = '';
  @Input() total: string = '';
  @Input() cardShape: 'default' | 'compact' = 'default';
  @Input() secureText: string = '';
  @Input() showCardForm: boolean = false;
  @Input() showMobileMoneyForm: boolean = false;
  @Input() showPaypalForm: boolean = false;
  @Input() paymentType: 'card' | 'mobilemoney' | 'paypal' = 'card';
  @Input() operator: string = 'Orange Money';
  @Input() phonePrefix: string = '+223';

  cardNumber = '';
  cardName = '';
  cardExpiry = '';
  cardCvv = '';

  phoneNumber = '';
}



import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { IonList, IonItem, IonLabel, IonInput, IonButton, IonText, IonSelect, IonSelectOption } from '@ionic/angular/standalone';

export type Field = 
  | {
      type: 'input';
      placeholder: string;
      formControlName: string;
      inputType?: string;
    }
  | {
      type: 'select';
      placeholder: string;
      formControlName: string;
      options: string[];
    }
  | {
      type: 'phone';
      placeholder: string;
      formControlName: string;
      countryCodeFormControlName: string;
      countryCodes: string[];
    };

@Component({
  selector: 'app-auth-form',
  standalone: true,
  templateUrl: './auth-form.component.html',
  styleUrls: ['./auth-form.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, IonList, IonItem, IonLabel, IonInput, IonButton, IonText, IonSelect, IonSelectOption]
})
export class AuthFormComponent {
  @Input() formTitle = '';
  @Input() formGroup!: FormGroup;
  @Input() fields: Field[] = [];
  @Input() submitLabel = 'Valider';
  @Input() errorMessages: Record<string, string> = {};

  @Output() submitForm = new EventEmitter<void>();

  onSubmit() {
    this.submitForm.emit();
  }
}






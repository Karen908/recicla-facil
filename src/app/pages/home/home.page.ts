import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IonContent, IonButton, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { leafOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,

  imports: [IonContent, IonButton, IonIcon, RouterLink],
})
export class HomePage {
  constructor() {
    addIcons({
      leafOutline,
    });
  }
}

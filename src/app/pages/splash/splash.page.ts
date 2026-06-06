import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { IonContent, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { leafOutline } from 'ionicons/icons';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,

  imports: [IonContent, IonIcon],
})
export class SplashPage implements OnInit {
  constructor(private router: Router) {
    addIcons({
      leafOutline,
    });
  }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 2000);
  }
}

import { Component } from '@angular/core';
import { UsersPageComponent } from './features/users/feature-users/users-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsersPageComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}

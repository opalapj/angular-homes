import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  template: `
    <h1>Welcome to {{title}}!</h1>

    
  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular.io-example';
}

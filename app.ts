import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true
})
export class App {
  // Interpolation
  title = "Angular Data Binding Demo";
  userName = "Ryzen Guerrero";

  // Property Binding
  imageUrl = 'https://via.placeholder.com/150';
  isDisabled = false;

  // Class Binding
  isSpecial = true;

  // Style Binding
  fontSize = 20;
  fontColor = 'blue';
}

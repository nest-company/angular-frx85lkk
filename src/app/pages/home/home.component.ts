import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {}
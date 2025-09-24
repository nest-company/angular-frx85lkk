import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-rifiuti',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './rifiuti.component.html',
  styleUrls: ['./rifiuti.component.scss']
})
export class RifiutiComponent {}
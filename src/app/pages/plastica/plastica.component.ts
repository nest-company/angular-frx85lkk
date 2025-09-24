import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-rifiuti',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './plastica.component.html',
  styleUrls: ['./plastica.component.scss']
})
export class PlasticaComponent {}
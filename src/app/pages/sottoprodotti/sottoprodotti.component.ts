import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-sottoprodotti',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './sottoprodotti.component.html',
  styleUrls: ['./sottoprodotti.component.scss']
})
export class SottoprodottiComponent {}
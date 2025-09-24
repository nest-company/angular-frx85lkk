import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-the-company',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './the-company.component.html',
  styleUrls: ['./the-company.component.scss']
})
export class TheCompanyComponent {}
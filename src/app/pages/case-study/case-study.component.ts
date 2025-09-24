import { Component } from '@angular/core';
import { DxToolbarModule, DxButtonModule, DxScrollViewModule } from 'devextreme-angular';

@Component({
  standalone: true,
  selector: 'app-case-study',
  imports: [DxToolbarModule, DxButtonModule, DxScrollViewModule],
  templateUrl: './case-study.component.html',
  styleUrls: ['./case-study.component.scss']
})
export class CaseStudyComponent {}
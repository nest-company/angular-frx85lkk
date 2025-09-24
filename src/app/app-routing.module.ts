import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'rifiuti', loadComponent: () => import('./pages/rifiuti/rifiuti.component').then(m => m.RifiutiComponent) },
  { path: 'plastica', loadComponent: () => import('./pages/plastica/plastica.component').then(m => m.PlasticaComponent) },
  { path: 'sottoprodotti', loadComponent: () => import('./pages/sottoprodotti/sottoprodotti.component').then(m => m.SottoprodottiComponent) },
  { path: 'the-company', loadComponent: () => import('./pages/the-company/the-company.component').then(m => m.TheCompanyComponent) },
  { path: 'case-study', loadComponent: () => import('./pages/case-study/case-study.component').then(m => m.CaseStudyComponent) },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top', bindToComponentInputs: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
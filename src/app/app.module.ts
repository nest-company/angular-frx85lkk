import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// DevExtreme moduli usati dai componenti caricati via routing
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxToolbarModule } from 'devextreme-angular/ui/toolbar';
import { DxScrollViewModule } from 'devextreme-angular/ui/scroll-view';

@NgModule({
  // niente declarations se usi componenti standalone
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent,            // importa il componente standalone root
    DxButtonModule,
    DxToolbarModule,
    DxScrollViewModule
  ],
  providers: [provideAnimations()],
  bootstrap: [AppComponent]  // avvio dell’app
})
export class AppModule {}
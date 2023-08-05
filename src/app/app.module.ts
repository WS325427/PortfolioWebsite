import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { WelcomePageComponent } from './components/welcome-page/welcome-page.component';
import { ContentBannerComponent } from './components/content-banner/content-banner.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeContentComponent } from './components/home-content/home-content.component';
import { RootContentComponent } from './components/root-content/root-content.component';
@NgModule({
  declarations: [
    AppComponent,
    WelcomePageComponent,
    ContentBannerComponent,
    HomeContentComponent,
    RootContentComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

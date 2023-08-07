import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { WelcomePageComponent } from './components/welcome-page/welcome-page.component';
import { ContentBannerComponent } from './components/content-banner/content-banner.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeContentComponent } from './components/home-content/home-content.component';
import { RootContentComponent } from './components/root-content/root-content.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { CvContentComponent } from './components/cv-content/cv-content.component';
import { AboutContentComponent } from './components/about-content/about-content.component';
@NgModule({
  declarations: [
    AppComponent,
    WelcomePageComponent,
    ContentBannerComponent,
    HomeContentComponent,
    RootContentComponent,
    CvContentComponent,
    AboutContentComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PdfViewerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

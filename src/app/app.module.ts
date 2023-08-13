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
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { RecaptchaModule } from 'ng-recaptcha';
import { ProjectContentComponent } from './components/project-content/project-content.component';
import { DigitalClockComponent } from './components/digital-clock/digital-clock.component';
import { WeatherComponent } from './components/weather/weather.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
@NgModule({
  declarations: [
    AppComponent,
    WelcomePageComponent,
    ContentBannerComponent,
    HomeContentComponent,
    RootContentComponent,
    CvContentComponent,
    AboutContentComponent,
    ContactFormComponent,
    ProjectContentComponent,
    DigitalClockComponent,
    WeatherComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    PdfViewerModule,
    RecaptchaModule,
    NgxChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

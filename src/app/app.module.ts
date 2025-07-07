import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { WelcomePageComponent } from './components_v1/welcome-page/welcome-page.component';
import { ContentBannerComponent } from './components_v1/content-banner/content-banner.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeContentComponent } from './components_v1/home-content/home-content.component';
import { RootContentComponent } from './components_v1/root-content/root-content.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { CvContentComponent } from './components_v1/cv-content/cv-content.component';
import { AboutContentComponent } from './components_v1/about-content/about-content.component';
import { ContactFormComponent } from './components_v1/contact-form/contact-form.component';
import { RecaptchaModule } from 'ng-recaptcha';
import { ProjectContentComponent } from './components_v1/project-content/project-content.component';
import { DigitalClockComponent } from './components_v1/digital-clock/digital-clock.component';
import { WeatherComponent } from './components_v1/weather/weather.component';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { V2BannerComponent } from './components/v2-banner/v2-banner.component';
import { V2RootContentComponent } from './components/v2-root-content/v2-root-content.component';
import { V2SocialsComponent } from './components/v2-socials/v2-socials.component';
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
    WeatherComponent,
    V2BannerComponent,
    V2RootContentComponent,
    V2SocialsComponent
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

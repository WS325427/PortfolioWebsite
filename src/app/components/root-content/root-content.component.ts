import { trigger, state, style, animate, transition } from '@angular/animations';
import { Component,AfterContentInit,ViewChild,ElementRef, AfterViewInit, Input } from '@angular/core';
import { ContentBannerComponent } from '../content-banner/content-banner.component';
interface backgroundStyles{
  Welcome:string,
  Home:string,
  About:string,
  Project:string
}
@Component({
  selector: 'app-root-content',
  templateUrl: './root-content.component.html',
  styleUrls: ['./root-content.component.css'],
  animations: [
    trigger(
      'inOutAnimation', 
      [
        transition(
          ':enter', 
          [
            style({ opacity: 0,
                transform:"scale(0.1)"
            }),
            animate('1s ease-out', 
                    style({ opacity: 1,
                      transform:"scale(1)"
                    }))
          ]
        ),
        transition(
          ':leave', 
          [
            style({  opacity: 1,
              transform:"scale(1)"
            }),
            animate('1s ease-in', 
                    style({ opacity: 0,
                      transform:"scale(2)"
                    }))
          ]
        )
      ]
    )
  ]
})
export class RootContentComponent{
  @Input() public chosenContentSegment:string = ''
  public showCV = false
  @ViewChild('banner') private bannerElement!:ContentBannerComponent

  private backgroundAnimationClassList:string[] = ['welcomeBackgroundAnimation','homeBackgroundAnimation','aboutBackgroundAnimation','projectBackgroundAnimation'] 
  private backgroundStyle:backgroundStyles = {
    Welcome:"welcomeBackgroundAnimation",
    Home:"homeBackgroundAnimation",
    About:"aboutBackgroundAnimation",
    Project:"projectBackgroundAnimation"
  }
  public updateContentView(view:string){
    this.chosenContentSegment = view
    const backgroundView = document.getElementById("backgroundContainer")

    this.backgroundAnimationClassList.forEach((name:any)=>{
      backgroundView!.classList.remove(name)
    })
    backgroundView!.classList.add(this.backgroundStyle[view as keyof backgroundStyles])
  }

  public showCVPage(value:boolean){
    this.showCV = value
  }
}

import { trigger, state, style, animate, transition } from '@angular/animations';
import { Component, AfterContentInit } from '@angular/core';

@Component({
  selector: 'app-welcome-page',
  templateUrl: './welcome-page.component.html',
  styleUrls: ['./welcome-page.component.css'],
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
export class WelcomePageComponent implements AfterContentInit{
  public welcomePageMode:boolean = false
  public chosenContentSegment:string = 'Home'
  private defaultContentSegment = "Home"
  ngAfterContentInit(): void {
    if(!this.welcomePageMode){
      this.transitionToMainContent()
    }
  }
  
  public transitionToMainContent(){
    const backgroundView = document.getElementById("backgroundContainer")
    backgroundView!.classList.remove("defaultBackgroundAnimation")
    backgroundView!.classList.add("contentBackgroundAnimation")
    this.welcomePageMode = false
    this.chosenContentSegment = this.defaultContentSegment
  }

  private transitionToWelcomePage(){
    this.welcomePageMode = true
    const backgroundView = document.getElementById("backgroundContainer")
    backgroundView!.classList.add("defaultBackgroundAnimation")
    backgroundView!.classList.remove("contentBackgroundAnimation")
  }
  public updateContentView(view:string){
    this.chosenContentSegment = view

    if(view=="Welcome"){
      this.transitionToWelcomePage()
    }

  }
}

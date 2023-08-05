import {  Component, EventEmitter, Output,AfterContentInit } from '@angular/core';

@Component({
  selector: 'app-content-banner',
  templateUrl: './content-banner.component.html',
  styleUrls: ['./content-banner.component.css']
})
export class ContentBannerComponent  implements AfterContentInit{
  public defaultPageView:string = 'Home'
  ngAfterContentInit(): void {
    this.updatePage(this.defaultPageView)
  }
  @Output() public setContentView = new EventEmitter()

  private bannerElements = document.getElementsByClassName("banner")
  private bannerBackgroundHoverClassNames:string[] = ['homeBannerHoverBackground','welcomeBannerHoverBackground']
  public welcomePage(){
    this.setContentView.emit("Welcome")
    this.removeCommonBannerStyling()
    this.addBackgroundHoverClass("welcomeBannerHoverBackground")
    document.getElementById('welcomeBannerText')!.style.fontWeight = '600'
  }
  public homePage(){
    this.setContentView.emit("Home")
    this.removeCommonBannerStyling()
    this.addBackgroundHoverClass("homeBannerHoverBackground")
    document.getElementById('homeBannerText')!.style.fontWeight = '600'
  }
  public updatePage(pageName:string){
    const pageNavigate:any = {
      Home:()=>this.homePage(),
      Welcome:()=>this.welcomePage(),
    }
    pageNavigate[pageName]()
  }
  private removeCommonBannerStyling(){
   Array.from(this.bannerElements).forEach((elem:Element)=>{
    if((elem as HTMLDivElement).classList.contains('bannerOptions')){
      (elem as HTMLDivElement).style.fontWeight = 'normal'
    }

    this.bannerBackgroundHoverClassNames.forEach((names:string)=>{
      elem.classList.remove(names)
    })
   })
  }
  private addBackgroundHoverClass(className:string){
    Array.from(this.bannerElements).forEach((elem:Element)=>{
        elem.classList.add(className)
     })
  }
}

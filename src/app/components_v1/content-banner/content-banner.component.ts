import {  Component, EventEmitter, Output,AfterContentInit, Input } from '@angular/core';

@Component({
  selector: 'app-content-banner',
  templateUrl: './content-banner.component.html',
  styleUrls: ['./content-banner.component.css']
})
export class ContentBannerComponent  implements AfterContentInit{
  @Input() public defaultPageView:string = ''
  ngAfterContentInit(): void {
    this.updatePage(this.defaultPageView)
  }
  @Output() public setContentView = new EventEmitter()
  @Output() public showCVEmit = new EventEmitter()

  private bannerElements = document.getElementsByClassName("banner")
  private bannerBackgroundHoverClassNames:string[] = ['homeBannerHoverBackground','welcomeBannerHoverBackground','aboutBannerHoverBackground','projectBannerHoverBackground']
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
  public projectPage(){
    this.setContentView.emit("Project")
    this.removeCommonBannerStyling()
    this.addBackgroundHoverClass("projectBannerHoverBackground")
    document.getElementById('projectBannerText')!.style.fontWeight = '600'
  }
  public aboutPage(){
    this.setContentView.emit("About")
    this.removeCommonBannerStyling()
    this.addBackgroundHoverClass("aboutBannerHoverBackground")
    document.getElementById('aboutBannerText')!.style.fontWeight = '600'
  }
  public updatePage(pageName:string){
    const pageNavigate:any = {
      Home:()=>this.homePage(),
      Welcome:()=>this.welcomePage(),
      About:()=>this.aboutPage(),
      Project:()=>this.projectPage(),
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
  public showCVPage(){
    this.showCVEmit.emit(true)
  }
}

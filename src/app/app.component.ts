import { AfterContentInit, AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { AppDataService } from './services/app-data.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit{
  constructor(private data:AppDataService){}
  public dataInitialised = false

  private circleSize = 16
  private circleSizePx = `${this.circleSize}px`
  private pixelEdgeBuffer = 2
  private pulseTimeoutId:any
  private idleMouseTimeLimit = 5
  private idleMouseCounter = 0
  private idleMouseIntervalId:any
  @ViewChild('mouse') private mouseEffectElement!:ElementRef;
  private get mouse(): HTMLCanvasElement{
    return this.mouseEffectElement.nativeElement;
  }
  private mouseIdleResizeId:any
  ngAfterViewInit(): void {
    this.initialiseCircleMouse()
    fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => {this.data.ip = data.ip
      this.ipDetails()
    })
    .finally(()=>{
      
    });
  }

  private ipDetails(){
    
    fetch(`https://ipapi.co/${this.data.ip}/json/`)
    .then(response=>response.json())
    .then(data=>{
      this.data.ipDetails = data
    })
    .catch(error=>{
      console.log("Weather data unavailable")
    })
    .finally(()=>{
      this.dataInitialised=true
    })
  }


  @HostListener('mousemove', ['$event'])
  handleMousemove(event:MouseEvent) {

    if(!this.mouse)return
    this.originalMouseSize()

    if(0>event.clientX-this.circleSize/2-this.pixelEdgeBuffer){
      this.mouse!.style.left = `${0}px`
    }
    else if(window.innerWidth<event.clientX+this.circleSize/2+this.pixelEdgeBuffer){
      this.mouse!.style.left = `${window.innerWidth-this.circleSize-this.pixelEdgeBuffer}px`
    }
    else{
      this.mouse!.style.left = `${event.clientX-this.circleSize/2}px`
    }


    if(0>event.clientY-this.circleSize/2-this.pixelEdgeBuffer){
      this.mouse!.style.top = `${0}px`
    }
    else if(window.innerHeight<event.clientY+this.circleSize/2+this.pixelEdgeBuffer){
      this.mouse!.style.top = `${window.innerHeight-this.circleSize-this.pixelEdgeBuffer}px`
    }
    else{
      this.mouse!.style.top = `${event.clientY-this.circleSize/2}px`
    }

    this.idleMouseCounterStart()

  }

  @HostListener('click',['$event'])
  onClick(event:MouseEvent){
    window.clearTimeout(this.pulseTimeoutId)
    this.mouse!.className = 'animatePulse'
    this.pulseTimeoutId = window.setTimeout(()=>{
      this.mouse!.classList.remove('animatePulse')
    },500)

  }
  private initialiseCircleMouse(){
    this.mouse!.style.width = this.circleSizePx
    this.mouse!.style.height = this.circleSizePx
  }

  private originalMouseSize(){
    window.clearTimeout(this.idleMouseIntervalId)
    this.idleMouseCounter = 0
    this.mouse.className = 'mouseOriginalSize'
    this.mouse.classList.remove('mouseShrinks')
  }
  private idleMouseCounterStart(){
    this.idleMouseIntervalId = setInterval(()=>{
      if(this.idleMouseCounter>this.idleMouseTimeLimit)return
      this.idleMouseCounter+=1
      if(this.idleMouseCounter == this.idleMouseTimeLimit){
        this.mouse.classList.add('mouseShrinks')
      }
    },1000)
  }
  title = 'JoshuaDalanginPortfolio';
}

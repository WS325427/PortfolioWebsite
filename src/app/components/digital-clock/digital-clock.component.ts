import { AfterContentChecked, AfterContentInit, Component } from '@angular/core';

@Component({
  selector: 'app-digital-clock',
  templateUrl: './digital-clock.component.html',
  styleUrls: ['./digital-clock.component.css']
})
export class DigitalClockComponent implements AfterContentInit {
  ngAfterContentInit(): void {
    setInterval(()=>{
      this.updateTime()
    },1000)
    
  }
  public date:string = 'Monday 1st January'
  public hours:string = '00'
  public minutes:string = '00'
  public seconds:string = '00'
  private dateOptions:Object = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric'}
  private updateTime(){
    const time = new Date((new Date).getTime()+1000)
    this.hours = this.formatDigitsLessThanTen(time.getHours())
    this.minutes = this.formatDigitsLessThanTen(time.getMinutes())
    this.seconds = this.formatDigitsLessThanTen(time.getSeconds())
    this.date = time.toLocaleDateString('en-us',this.dateOptions)
  }
  private formatDigitsLessThanTen(num:number){
    if(num<10){
      return '0'+num.toString()
    }
    return num.toString()
  }

}

import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-content-banner',
  templateUrl: './content-banner.component.html',
  styleUrls: ['./content-banner.component.css']
})
export class ContentBannerComponent {
  @Output() public setContentView = new EventEmitter()
  public welcomePage(){
    this.setContentView.emit("Welcome")
  }
}

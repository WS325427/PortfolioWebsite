import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-cv-content',
  templateUrl: './cv-content.component.html',
  styleUrls: ['./cv-content.component.css']
})
export class CvContentComponent {
  public showCV = false
  public pdfSrc = "../../assets/CV_JoshuaDalangin.pdf";
  @Output() public showCVEmit = new EventEmitter()
  // public pdfSrc = "https://drive.google.com/file/d/1h2w_TFkcPqj4icR4ujZDOU5G70wAoMcb/view?usp=sharing";

  public showCVPage(value:boolean){
    this.showCVEmit.emit(value) 
  }

  public confirmDownloadCV(){
    return confirm("Confirm Download?")
  }
}

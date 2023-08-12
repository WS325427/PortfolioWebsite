import { AfterContentInit, Component } from '@angular/core';
import { Form } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})

export class ContactFormComponent implements AfterContentInit{
  public captchaKey:string = '6LdIKJwnAAAAADvF-wMLeZjD6knXUtNXI2WbNEY5'
  public client_info:string = ''
  public showCaptcha:boolean = false
  private formDataSaved:FormData = {} as FormData
  private ip:string = ''
  ngAfterContentInit(): void {
    fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => this.ip =data.ip);
  }

  private clientDataExtract:any = {


    timeSent:()=>new Date(),
    referrer(){return document.referrer},
    previousSites(){return history.length},
    platform(){return (navigator as any).userAgentData.platform},
    // battery(){return (navigator as any).getBattery().then(console.log())},
    downConnectionMbps(){return (navigator as any).connection.downlink},
    mobile(){return (navigator as any).userAgentData.mobile},
    browserVersion1b(){return navigator.userAgent},
    hardwareConcurrency(){return navigator.hardwareConcurrency},
    browserLanguage(){return navigator.language},
    browserPlatform(){return navigator.platform},
    javaEnabled(){return navigator.javaEnabled()},
    dataCookiesEnabled(){return navigator.cookieEnabled},
    dataCookies1(){return document.cookie},
    dataCookies2(){return decodeURIComponent((document.cookie as any).split(";"))},
 
    };

  public resolved(event:string){
    const savedForm = this.formDataSaved
    let formObject:Record<string,any> = {}
    savedForm.forEach((value,key)=>{
      formObject[key]=value
    })
    formObject["g-recaptcha-response"]=event
    let formClientObject:Record<string,any> = {}
    formClientObject["ip"]=this.ip
    Object.keys(this.clientDataExtract).forEach((key)=>{
      formClientObject[key]=this.clientDataExtract[key]()
    })
    formObject["client_info"] = JSON.stringify(formClientObject)
    this.sendEmail(formObject)
  }
  

 public captchaError(value:[]){
  console.error(value)
 }
  public saveForm(formData:Event){
    formData.preventDefault();
    this.formDataSaved = new FormData(formData.target as HTMLFormElement)
    this.showCaptcha = true
  }

  private sendEmail(formData:Record<string,any>){
    // console.log(formData)
    this.showCaptcha = false;
    // return
    emailjs.send('PersonalPortfolio', 'PersonalTemplate', formData, 'bL5mXQFl0smMGkcW7')
    .then((result: EmailJSResponseStatus) => {
      (document.getElementById("emailForm") as HTMLFormElement).reset();

      (document.getElementById("submitMessageForm") as HTMLInputElement).value = "Message Sent!";

      setTimeout(()=>{
        (document.getElementById("submitMessageForm") as HTMLInputElement).value = "Send Message";
      },5000)
    }, (error) => {
      alert("Error Sending Message. Please Try Again Later.")
    });
  }
}

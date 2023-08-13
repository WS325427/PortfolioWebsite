import { Injectable } from '@angular/core';

interface IPJson{
  as?:string,
  city?:string,
  country?:string,
  countryCode?:string,
  isp?:string,
  lat?:number,
  lon?:number,
  org?:string,
  query?:string,
  region?:string,
  regionName?:string,
  status?:string,
  timezone?:string,
  zip?:string
  }

@Injectable({
  providedIn: 'root'
})
export class AppDataService {

  ip:string =''
  ipDetails:IPJson = {}
  weatherData:Object={}

}

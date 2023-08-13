import { AfterContentInit, Component } from '@angular/core';
import { AppDataService } from 'src/app/services/app-data.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements AfterContentInit{
  constructor(private data:AppDataService){
  }
  public dataInitialised:boolean=false
  private latitude:number|undefined
  private longitude:number|undefined
  private timeZone:string|undefined = 'GMT'
  public lineChartDataSet:object = {}
  private _chartVh = 15
  private _chartVw = 30
  public chartDimensions:[number,number] = [300,300]
  public city:string|undefined = ''
  public currentTemp:number|undefined=0
  private weatherApiLink=()=>`https://api.open-meteo.com/v1/forecast?latitude=${this.latitude}&longitude=${this.longitude}&timezone=${this.timeZone}&daily=temperature_2m_max&daily=temperature_2m_min&current_weather=true`
 
  ngAfterContentInit(): void {
    this.city = this.data.ipDetails.city
    if(!this.data.ipDetails.latitude)return

    this.calculateChartDimensions()
    if(Object.keys(this.data.weatherData).length){
      this.reformatDataToLineChart(this.data.weatherData)
      this.buildWeatherTable(this.data.weatherData)
      this.currentTemp = (this.data.weatherData as any).current_weather.temperature
      return
    }

    this.latitude=this.data.ipDetails.latitude
    this.longitude=this.data.ipDetails.longitude
    this.timeZone = this.data.ipDetails.timezone


    this.getWeatherForecast()
  }

  private calculateChartDimensions(){
    const chartHeight = Math.round(innerHeight/(100/this._chartVh))
    const chartWidth =  Math.round(innerWidth/(100/this._chartVw))
    this.chartDimensions = [chartWidth,chartHeight] 
  }
  private getWeatherForecast(){
    fetch(this.weatherApiLink())
    .then(response=>response.json())
    .then(data=>{
      this.data.weatherData = data
      this.currentTemp = data.current_weather.temperature
      this.reformatDataToLineChart(data)
      this.buildWeatherTable(data)
    })
  }

  private buildWeatherTable(data:any){
    console.log(data)
    const tableContainer = document.getElementById("weatherTable")
    const tableElement = document.createElement('table')
    tableElement.id = 'tableContainer'

    const maxTemp = data.daily.temperature_2m_max as []
    const minTemp = data.daily.temperature_2m_min as []
    const time = data.daily.time as []
    const tableHeaders:Record<string,any> = {
      Date:time,
      Max:maxTemp,
      Min:minTemp
    }

    //build header
    Object.keys(tableHeaders).forEach((key:any)=>{
      const tableHead = document.createElement('th')
      tableHead.innerHTML = key
      tableElement.append(tableHead)
    })
 
    
    //build datarows
    time.forEach((date,index)=>{
      const tableRow = document.createElement('tr')
      Object.keys(tableHeaders).forEach((category=>{
        const tableData = document.createElement('td')
        tableData.style.border ='solid 1px gray'
        tableData.innerHTML = tableHeaders[category][index]
        tableRow.append(tableData)
      }))
      tableElement.append(tableRow)
    })
    tableElement!.style.width='100%'
    tableElement!.style.height='100%'
    tableElement!.style.textAlign='center'
    tableContainer!.append(tableElement)



  }
  private reformatDataToLineChart(data:any){
    let lineDataFormatted:any[] = []
    const categories = data.daily.time as []
    const maxTemp = data.daily.temperature_2m_max as []
    const minTemp = data.daily.temperature_2m_min as []

    const seriesTypes = {
      maximumTemperature:maxTemp,
      minimumTemperature:minTemp
    }

    for (const [key, value] of Object.entries(seriesTypes)) {
      let group:Record<string,any> = {"name":key}
      let series:any[] = []
      categories.forEach((date,index)=>{
        series.push({
          "name":date,
          "value":value[index]
        })
      })
      group["series"] = series
      lineDataFormatted.push(group)
    }
    this.lineChartDataSet = lineDataFormatted
    this.dataInitialised=true
  }

} 


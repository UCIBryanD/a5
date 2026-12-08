import { ConstructorProvider, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Amiibo } from '../data/amiibo';
import { AmiiboResponse } from '../data/amiibo';


@Injectable({
  providedIn: 'root'
})


export class ApiService {
  base_url:string = "https://amiiboapi.org/api";

  constructor(private http:HttpClient) {}

  private sendRequest(endpoint: string):Promise<any>   {
    var uri:string = this.base_url + endpoint;

    //uri = this.base_url + "/?name=mario";
    return firstValueFrom(this.http.get(uri)).then((response) => {
      //console.log(response);
      return response;
    }, (err) => {
      return err;
    });
  }

  getAll(): Promise<Amiibo[]> {
    return this.sendRequest('/amiibo/').then((data) => {
      const json_arr = data["amiibo"].map((json_obj: AmiiboResponse) => new Amiibo(json_obj));
      return json_arr;
    });
  }

  getSingle(endpt:string): Promise<Amiibo> {
    return this.sendRequest(endpt).then((data) => {
      console.log(data);
      //console.log("data dump");
      
      const amiibo = new Amiibo(data["amiibo"][0]); // changes depending on whether subinfo of "amiibo" is array or not
      //console.log(amiibo);
      //console.log("split");
      return amiibo;
    });
  }

  getSingleId(endpt:string, id:string): Promise<Amiibo> {
    return this.sendRequest(endpt).then((data) => {
      for (let i = 0; i < data["amiibo"].length; ++i) {
        console.log(data["amiibo"][i]);
        if (data["amiibo"][i].head + data["amiibo"][i].tail === id) {
          console.log(data["amiibo"][i]);
          return new Amiibo(data["amiibo"][i]);
        }
      }
      return new Amiibo(data["amiibo"][0]); 
    });
  }

  getName(name:string): Promise<Amiibo> {
    return this.getSingle("/amiibo/?name=" + name).then((data) => {
      return data;
    });
  }

  getId(id:string) {
    //console.log(this.getSingle("/?id=" + id));
    return this.getSingle("/amiibo/?id=" + id).then((data) => {
      //console.log(data);
      return data;
    });
  }

  getUsage(id:string) {
    return this.getSingleId("/amiibo/?character=0x" + id.substring(0, 4) + "&showusage", id).then((data) => {
      //console.log("usage");
      return data;
    });
  }

  getAllGames() {
    return this.sendRequest("/gameseries").then((data) => {
      console.log(data);
      let allGames:string[] = []
      for (let i = 0; i < data["amiibo"].length; ++i) {
        allGames.push(data["amiibo"][i]["name"]);
      }
      return allGames;
    });
  }

  getAllSeries() {
    return this.sendRequest("/amiiboseries").then((data) => {
      console.log(data);
      let allSeries:string[] = []
      for (let i = 0; i < data["amiibo"].length; ++i) {
        allSeries.push(data["amiibo"][i]["name"]);
      }
      return allSeries;
    });
  }




  
}

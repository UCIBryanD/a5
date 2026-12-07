import { ConstructorProvider, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Amiibo } from '../data/amiibo';
import { AmiiboResponse } from '../data/amiibo';


@Injectable({
  providedIn: 'root'
})


export class ApiService {
  base_url:string = "https://amiiboapi.org/api/amiibo";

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
    return this.sendRequest('/').then((data) => {
      const json_arr = data["amiibo"].map((json_obj: AmiiboResponse) => new Amiibo(json_obj));
      return json_arr;
    });
  }

  getSingle(endpt:string): Promise<Amiibo> {
    return this.sendRequest(endpt).then((data) => {
      console.log(data);
      console.log("data dump");

      const amiibo = new Amiibo(data["amiibo"][0]); // changes depending on whether subinfo of "amiibo" is array or not
      console.log(amiibo);
      //console.log("split");
      return amiibo;
    });
  }

  getName(name:string): Promise<Amiibo> {
    return this.getSingle("/?name=" + name).then((data) => {
      return data;
    });
  }

  getId(id:string) {
    //console.log(this.getSingle("/?id=" + id));
    return this.getSingle("/?id=" + id).then((data) => {
      //console.log(data);
      return data;
    });
  }

  getUsage(head:string) {
    return this.getSingle("/?character=0x" + head + "&showusage").then((data) => {
      //console.log("usage");
      //console.log(data);
      return data;
    });
  }




  
}

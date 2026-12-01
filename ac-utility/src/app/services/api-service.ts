import { ConstructorProvider, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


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
      console.log(response);
      return response;
    }, (err) => {
      return err;
    });
  }

  getAll() {
    this.sendRequest('/');
  }

  getName(name:string) {
    this.sendRequest("/?name=" + name);
  }

  
}

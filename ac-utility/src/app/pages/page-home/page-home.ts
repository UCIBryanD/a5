import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../footer/footer';
import { Navbar } from '../../navbar/navbar';
import { ApiService } from '../../services/api-service';

@Component({
  imports: [Footer, Navbar],
  selector: 'app-page-home',
  styleUrl: './page-home.css',
  templateUrl: './page-home.html',
})
export class PageHome {
  constructor(private api_service: ApiService) {}

  callApi() {
    this.api_service.getAll().then((data) => {
      console.log(data);
    });
  }
}



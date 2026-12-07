import { Component, OnInit, signal, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Footer } from '../../footer/footer';
import { Navbar } from '../../navbar/navbar';
import { ApiService } from '../../services/api-service';
import { Amiibo } from '../../data/amiibo';

@Component({
  imports: [Footer, Navbar],
  selector: 'app-page-catalogue',
  styleUrl: './page-catalogue.css',
  templateUrl: './page-catalogue.html',
  standalone: true
})

export class PageCatalogue {
  //display_amiibo:Amiibo[] = [];
  display_amiibo = signal<Amiibo[] | any>(null);
  num_entries: number = 100;

  //num_rows: number = 0;
  num_rows = signal<number | any>(0);
  //num_cols: number = 4;
  num_cols = signal<number | any>(4);


  constructor(private route: ActivatedRoute, private api_service: ApiService) {
    this.getAllAmiibo();
  }


  getAllAmiibo() {
    this.api_service.getAll().then((data) => {
      //this.display_amiibo = data.slice(0, this.num_entries);
      this.setAmiibo(data.slice(0, this.num_entries));
      console.log(this.display_amiibo());

      if (this.display_amiibo().length == 0) {this.num_rows.set(0);}
      else {this.num_rows.set(Math.floor(this.display_amiibo().length / this.num_cols()) + 1);}
      //console.log(this.num_rows());
      //console.log(this.num_cols());
    });
  }

  setAmiibo(data:Amiibo[]) {
    this.display_amiibo.set(data);
  }

  search() {
    this.api_service.getAll().then((data) => {
      for (let i = 0; i < data.length; ++i) {

      }
    });
  }
}

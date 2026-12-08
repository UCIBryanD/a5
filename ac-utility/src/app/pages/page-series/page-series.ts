import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { customMap } from '../../data/amiibo';
import { Footer } from '../../footer/footer';
import { Navbar } from '../../navbar/navbar';
import { ApiService } from '../../services/api-service';
import { Amiibo } from '../../data/amiibo';
import { KeyValuePipe } from '@angular/common';

@Component({
  imports: [Footer, Navbar, KeyValuePipe],
  selector: 'app-page-series',
  styleUrl: './page-series.css',
  templateUrl: './page-series.html',
  standalone: true
})

export class PageSeries {
  //display_amiibo:Amiibo[] = [];
  display_amiibo = signal<Amiibo[] | any>(null);
  num_entries: number = 0;

  listAmiibo = signal<customMap|any>(null);

  //num_rows: number = 0;
  num_rows = signal<number | any>(0);
  //num_cols: number = 4;
  num_cols = signal<number | any>(4);


  constructor(private route: ActivatedRoute, private api_service: ApiService) {
    this.setGames();
  }

  setGames() {
    this.api_service.getAllGames().then((data) => {
      for (let i = 0; i < data.length; ++i) {
        this.listAmiibo.update((info) => ({
          ...info,
          [data[i]]: []
        })
        );
      }
    });
    this.getAllAmiibo();
    //console.log(this.display_amiibo);
    
  }

  getAllAmiibo() {
    this.api_service.getAll().then((data) => {
      //this.display_amiibo = data.slice(0, this.num_entries);
      //this.setAmiibo(data.slice(0, this.num_entries));
      this.setAmiibo(data);
      
    });
  }

  setAmiibo(data:Amiibo[]) {
    this.display_amiibo.set(data);

    for (let i = 0; i < this.display_amiibo().length; ++i) {
      let temp = this.listAmiibo()[this.display_amiibo()[i].gameSeries];
      temp.push(this.display_amiibo()[i]);
      this.listAmiibo.update((info) => ({
          ...info,
          [this.display_amiibo()[i].gameSeries]: temp
        })
        );
    }
    console.log(this.listAmiibo());
  }

  
}

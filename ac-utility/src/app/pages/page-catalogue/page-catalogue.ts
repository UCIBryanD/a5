import { Component, OnInit, signal } from '@angular/core';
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
  num_entries: number = 0;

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
      //console.log(this.display_amiibo());

      //console.log(this.num_rows());
      //console.log(this.num_cols());
    });
  }

  setAmiibo(data:Amiibo[]) {
    this.display_amiibo.set(data);
    if (this.display_amiibo().length == 0) {this.num_rows.set(0);}
    else {this.num_rows.set(Math.floor(this.display_amiibo().length / this.num_cols()) + 1);}
  }

  search(searchTerm:string, selectMode:string, figurines:boolean, cards:boolean, amiiboCt:string) {
    console.log(searchTerm);
    //console.log(selectMode);
    //console.log(figurines);
    //console.log(cards);
    //console.log(amiiboCt);
    searchTerm = searchTerm.toLowerCase();
    let ct = Number(amiiboCt);
    console.log(ct);
    this.api_service.getAll().then((data) => {
      const superset:Amiibo[] = data;
      let subset:Amiibo[] = []
      //this.setAmiibo(data.slice(0, this.num_entries));
      // would use fuzzy search here but need install library
      for (let i = 0; i < data.length; ++i) {
        if (subset.length >= ct) {
          //console.log(subset);
          //console.log("length break");
          break;
        }

        if (!((figurines && data[i].type === "Figure") || (cards && data[i].type === "Card"))) {
          continue;
        } 


        if (searchTerm !== "") {
          if (selectMode == "0") {
            if (superset[i].name.toLowerCase() === searchTerm || superset[i].character.toLowerCase() === searchTerm || superset[i].gameSeries.toLowerCase() === searchTerm) {
              subset.push(data[i]);
            }
          }
          else if (selectMode == "1") {
            if (superset[i].name.toLowerCase() === searchTerm || superset[i].character.toLowerCase() === searchTerm) {
              subset.push(data[i]);
            }
          }
          else if (selectMode == "2") {
            if (superset[i].gameSeries.toLowerCase() === searchTerm) {
              subset.push(data[i]);
            }
          }
        }
        else {subset.push(data[i]);}
      }

      console.log(subset);
      this.setAmiibo(subset);

    });

  }
}

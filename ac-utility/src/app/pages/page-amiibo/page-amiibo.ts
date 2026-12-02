import { Component, signal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api-service';
import { Amiibo } from '../../data/amiibo';

@Component({
  selector: 'app-page-amiibo',
  styleUrl: './page-amiibo.css',
  templateUrl: './page-amiibo.html',
  standalone: false
})
export class PageAmiibo implements OnInit{
  amiibo_id:string = "";
  amiibo = signal<Amiibo | any>(null);
  //amiibo:Amiibo | undefined;

  constructor(private route: ActivatedRoute, private apiService: ApiService) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')
    if (id) {
  	  this.amiibo_id = id;
    }
  	//TODO: Inject the spotifyService and use it to get the track data
    this.apiService.getId(this.amiibo_id).then((response) => {
      //console.log(response);
      this.amiibo.set(response);
      //this.amiibo_sig.set(response);
      //console.log(this.amiibo);
    });
  }

  getData() {
    console.log(this.amiibo);
  }
}


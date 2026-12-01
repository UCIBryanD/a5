import { Component } from '@angular/core';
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
  display_amiibo:Amiibo[] = [];

  constructor(private route: ActivatedRoute, private api_service: ApiService) {

  }


  
}

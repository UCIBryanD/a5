import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { App } from './app';
import { PageCatalogue } from './pages/page-catalogue/page-catalogue';
import { PageHome } from './pages/page-home/page-home';
import { PageAmiibo } from './pages/page-amiibo/page-amiibo';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';

export const routes: Routes = [
    {path: 'home', component: PageHome},
    {path: 'catalogue', component: PageCatalogue},
    {path: "amiibo/:id", component: PageAmiibo},
    {path: '', redirectTo: 'home', pathMatch: 'full'}
];

@NgModule({
  declarations: [
    PageAmiibo
  ],
  imports: [
    Navbar,
    Footer,
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { App } from './app';
import { PageCatalogue } from './pages/page-catalogue/page-catalogue';
import { PageHome } from './pages/page-home/page-home';

export const routes: Routes = [
    {path: 'home', component: PageHome},
    {path: 'catalogue', component: PageCatalogue},
    {path: '', redirectTo: 'home', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
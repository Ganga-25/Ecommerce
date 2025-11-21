import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { ProductdetailsComponent } from './Products/productdetails/productdetails.component';

const routes: Routes = [
  {path:'login',component:LoginComponent},
  { path: 'product/:id', component: ProductdetailsComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FeaturesRoutingModule { }

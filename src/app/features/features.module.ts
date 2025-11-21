import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeaturesRoutingModule } from './features-routing.module';
import { LoginComponent } from './auth/login/login.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductdetailsComponent } from './Products/productdetails/productdetails.component';


@NgModule({
  declarations: [
    LoginComponent,
    ProductdetailsComponent
  ],
  imports: [
    CommonModule,
    FeaturesRoutingModule,
    ReactiveFormsModule
  ]
})
export class FeaturesModule { }

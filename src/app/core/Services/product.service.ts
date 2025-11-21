import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductResponse, ProductShows } from '../models/product-shows.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 

   private baseUrl='https://dummyjson.com/products'

  constructor(private http:HttpClient) { }
  getProducts():Observable<ProductResponse>{
    return this.http.get<ProductResponse>(this.baseUrl);
  }

getProductById(id: number): Observable<ProductShows> {
  return this.http.get<ProductShows>(`${this.baseUrl}/${id}`);
}

}
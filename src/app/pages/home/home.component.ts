import { Component, OnInit } from '@angular/core';
import { ProductShows } from 'src/app/core/models/product-shows.model';
import { ProductService } from 'src/app/core/Services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  productList: ProductShows[] = [];

  // ✅ NEW: Copy of products used for resetting search
  originalList: ProductShows[] = [];

  constructor(private productservice: ProductService) {}

  ngOnInit(): void {
    this.productservice.getProducts().subscribe({
      next: (res) => {
        console.log("API RESPONSE =", res);
        this.productList = res.products;

      
        this.originalList = [...this.productList];

        
      },
      error: (err) => {
        console.error("API ERROR =", err);
      }
    });
  }

 
  filterProducts(searchText: string) {
    searchText = searchText.toLowerCase();

    this.productList = this.originalList.filter(item =>
      item.title.toLowerCase().includes(searchText)
    );
  }

}

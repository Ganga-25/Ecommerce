import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductShows } from 'src/app/core/models/product-shows.model';
import { ProductService } from 'src/app/core/Services/product.service';

@Component({
  selector: 'app-productdetails',
  templateUrl: './productdetails.component.html',
  styleUrls: ['./productdetails.component.css']
})
export class ProductdetailsComponent {
    product!: ProductShows;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getProductById(+id).subscribe(res => {
        this.product = res;
      });
    }
  }

}

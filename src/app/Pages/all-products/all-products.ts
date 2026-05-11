import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from '../../Service/products-service';
import { Product } from '../../../Modele/ModeleCard';
import { ProductCard } from '../../Component/product-card/product-card';

@Component({
  selector: 'app-all-products',
  imports: [CommonModule,ProductCard],
  templateUrl: './all-products.html',
  styleUrl: './all-products.css',
})
export class AllProducts { private productService = inject(ProductList);

  products: Product[] = [];

  constructor() {
    this.products = this.productService.getProducts();
  }

}



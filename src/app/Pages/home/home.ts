import { Component, inject, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductList } from '../../Service/products-service';
import { ProductCard } from '../../Component/product-card/product-card';
import { Product } from '../../../Modele/ModeleCard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ProductCard,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  // Injection du service
  private productService = inject(ProductList);

  // Récupération des données
  products: Product[] = this.productService.getProducts();

   searchText: string = '';        // texte de recherche
  filteredProducts: Product[] = []; // produits filtrés

  constructor() {
    //Initialisation
    this.filteredProducts = this.products;
  }

  // Filtrage en fonction de la saisie
  filterProducts() {
    this.filteredProducts = this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // tri croissant
  sortAsc() {
    this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  // tri décroissant
  sortDesc() {
    this.filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

}

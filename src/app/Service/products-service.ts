import { Injectable } from '@angular/core';
import { Product } from '../../Modele/ModeleCard';

@Injectable({
  providedIn: 'root',
})
export class ProductList {

  private products: Product[] = [
    {
      id: 1,
      name: "Astérix",
      description: "Maquette d'Astérix",
      price: 12.99,
      image: "/Astérix-Figurine.jpg",
    },

    {
      id: 2,
      name: "Obélix",
      description: "Maquette d'Obélix",
      price: 10.99,
      image: "/Obélix-Figurine.jpg",
    },

    {
      id: 3,
      name: "Idéfix",
      description: "Maquette d'Idéfix",
      price: 11.99,
      image: "/Idéfixe-Figurine.jpg",
    },
  ];
getProducts(): Product[]{ return this.products; }
}

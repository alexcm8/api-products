import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  active: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://jsonblob.com/api/1313446273633935360';
  private products$ = new BehaviorSubject<Product[]>([]);

  constructor() { }

  // Devuelve observable para componentes
  getProducts() {
    return this.products$.asObservable();
  }

  // Traer productos desde la API
  async fetchProducts() {
    const response = await fetch(this.apiUrl);
    const data = await response.json();
    this.products$.next(data);
  }

  // Añadir un producto nuevo
  addProduct(product: Product) {
    const current = this.products$.value;
    this.products$.next([...current, product]);
  }

  // Eliminar producto por id
  deleteProduct(id: string) {
    const filtered = this.products$.value.filter(p => p.id !== id);
    this.products$.next(filtered);
  }
}

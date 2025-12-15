import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from '../../services/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="col-md-4 mb-3">
    <div class="card">
      <div class="card-body">
        <h5>{{ product.name }}</h5>
        <p>{{ product.category }} - {{ product.price }} €</p>
        <span class="badge" [class.bg-success]="product.active" [class.bg-danger]="!product.active">
          {{ product.active ? 'Activo' : 'Inactivo' }}
        </span>
        <button class="btn btn-sm btn-danger mt-2" (click)="delete()">Eliminar</button>
      </div>
    </div>
  </div>
  `
})
export class ProductCardComponent {

  @Input() product!: Product;

  constructor(private productService: ProductService) {}

  delete() {
    this.productService.deleteProduct(this.product.id);
  }
}

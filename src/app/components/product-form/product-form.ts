import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ProductService } from '../../services/product';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html'
})
export class ProductFormComponent {

  productForm!: FormGroup;  // ✅ Declaramos sin inicializar

  constructor(private fb: FormBuilder, private productService: ProductService) {
    // ✅ Inicializamos dentro del constructor, donde fb ya existe
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      active: [true]
    });
  }

  submit() {
    if (this.productForm.valid) {
      const newProduct = {
        id: uuidv4(),
        ...this.productForm.value
      };
      this.productService.addProduct(newProduct);
      this.productForm.reset({ active: true, price: 0 });
    }
  }
}

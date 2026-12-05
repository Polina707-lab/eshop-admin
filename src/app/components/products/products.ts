import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { Catalog } from '../../services/catalog';
import { CatalogBrand } from '../../models/catalog-brand';
import { CatalogType } from '../../models/catalog-type';
import { CatalogItem } from '../../models/catalog-item';

@Component({
  selector: 'app-products',
  imports: [ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  private catalogService = inject(Catalog);
  private fb = inject(FormBuilder);

  products = signal<CatalogItem[]>([]);
  brands = signal<CatalogBrand[]>([]);
  types = signal<CatalogType[]>([]);

  error = signal('');
  success = signal('');
  saving = signal(false);

  // Параметры пагинации
  pageIndex = signal(0);
  pageSize = 10;
  totalCount = signal(0);

  // Форма добавления товара
  productForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    description: [''],
    price: [0, [Validators.required, Validators.min(0.01)]],
    catalogBrandId: [0, [Validators.required, Validators.min(1)]],
    catalogTypeId: [0, [Validators.required, Validators.min(1)]],
    pictureFileName: [''],
    availableStock: [100, [Validators.required, Validators.min(0)]],
    restockThreshold: [10, [Validators.required, Validators.min(0)]],
    maxStockThreshold: [200, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    this.loadBrands();
    this.loadTypes();
    this.loadProducts();
  }

  // Получение списка брендов
  loadBrands(): void {
    this.catalogService.getBrands().subscribe({
      next: (data) => this.brands.set(data),
      error: () => this.error.set('Не удалось загрузить бренды')
    });
  }

  // Получение списка типов товаров
  loadTypes(): void {
    this.catalogService.getTypes().subscribe({
      next: (data) => this.types.set(data),
      error: () => this.error.set('Не удалось загрузить типы товаров')
    });
  }

  // Получение списка товаров
  loadProducts(): void {
    this.catalogService.getProducts(
      this.pageIndex(),
      this.pageSize
    ).subscribe({
      next: (result) => {
        this.products.set(result.data);
        this.totalCount.set(result.count);
      },
      error: () => {
        this.error.set('Не удалось загрузить товары');
      }
    });
  }

  // Добавление товара
  addProduct(): void {

    this.error.set('');
    this.success.set('');

    if (this.productForm.invalid || this.saving()) {
      this.productForm.markAllAsTouched();
      return;
    }

    const product = this.productForm.getRawValue();

    if (!product.name.trim()) {
      this.error.set('Введите название товара');
      return;
    }

    if (
      !Number.isInteger(product.availableStock) ||
      !Number.isInteger(product.restockThreshold) ||
      !Number.isInteger(product.maxStockThreshold)
    ) {
      this.error.set('Количество товара должно быть целым числом');
      return;
    }

    if (product.availableStock > product.maxStockThreshold) {
      this.error.set('Количество товара превышает максимальный запас');
      return;
    }

    if (product.restockThreshold > product.maxStockThreshold) {
      this.error.set('Порог пополнения превышает максимальный запас');
      return;
    }

    this.saving.set(true);

    this.catalogService.addProduct({
      ...product,
      name: product.name.trim(),
      description: product.description.trim() || null,
      pictureFileName: product.pictureFileName.trim() || null
    }).subscribe({
      next: () => {
        this.success.set('Товар успешно добавлен');
        this.productForm.reset();
        this.saving.set(false);

        this.pageIndex.set(0);
        this.loadProducts();
      },
      error: (err) => {
        this.error.set(
          err.error?.detail || 'Не удалось добавить товар'
        );

        this.saving.set(false);
      }
    });
  }

  // Получение названия бренда по ID
  getBrandName(id: number): string {
    return this.brands().find(b => b.id === id)?.brand || '—';
  }

  // Получение названия типа по ID
  getTypeName(id: number): string {
    return this.types().find(t => t.id === id)?.type || '—';
  }

  // Количество страниц
  totalPages(): number {
    return Math.max(1, Math.ceil(this.totalCount() / this.pageSize));
  }

  // Предыдущая страница
  previousPage(): void {
    if (this.pageIndex() > 0) {
      this.pageIndex.update(value => value - 1);
      this.loadProducts();
    }
  }

  // Следующая страница
  nextPage(): void {
    if (this.pageIndex() + 1 < this.totalPages()) {
      this.pageIndex.update(value => value + 1);
      this.loadProducts();
    }
  }
}
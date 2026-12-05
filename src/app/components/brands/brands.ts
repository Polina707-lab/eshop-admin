import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

import { Catalog } from '../../services/catalog';
import { CatalogBrand } from '../../models/catalog-brand';

@Component({
  selector: 'app-brands',
  imports: [ReactiveFormsModule],
  templateUrl: './brands.html',
  styleUrl: './brands.css'
})
export class Brands implements OnInit {

  private catalogService = inject(Catalog);

  brands = signal<CatalogBrand[]>([]);
  error = signal('');
  success = signal('');
  saving = signal(false);

  // Поле ввода названия бренда
  brandName = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

  ngOnInit(): void {
    this.loadBrands();
  }

  // Загрузка списка брендов
  loadBrands(): void {
    this.catalogService.getBrands().subscribe({
      next: (data) => {
        this.brands.set(data);
      },
      error: () => {
        this.error.set('Не удалось загрузить список брендов');
      }
    });
  }

  // Добавление нового бренда
  addBrand(): void {

    this.error.set('');
    this.success.set('');

    const name = this.brandName.value.trim();

    if (this.brandName.invalid || !name || this.saving()) {
      return;
    }

    this.saving.set(true);

    this.catalogService.addBrand(name).subscribe({
      next: () => {
        this.success.set('Бренд успешно добавлен');
        this.brandName.reset();
        this.saving.set(false);

        // Обновляем список брендов
        this.loadBrands();
      },
      error: (err) => {
        this.error.set(
          err.error?.detail || 'Не удалось добавить бренд'
        );
        this.saving.set(false);
      }
    });
  }
}
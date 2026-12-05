import { Component, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

import { Catalog } from '../../services/catalog';
import { CatalogType } from '../../models/catalog-type';

@Component({
  selector: 'app-types',
  imports: [ReactiveFormsModule],
  templateUrl: './types.html',
  styleUrl: './types.css'
})
export class Types implements OnInit {

  private catalogService = inject(Catalog);

  types = signal<CatalogType[]>([]);
  error = signal('');
  success = signal('');
  saving = signal(false);

  // Поле ввода названия типа товара
  typeName = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  });

  ngOnInit(): void {
    this.loadTypes();
  }

  // Загрузка списка типов товаров
  loadTypes(): void {
    this.catalogService.getTypes().subscribe({
      next: (data) => {
        this.types.set(data);
      },
      error: () => {
        this.error.set('Не удалось загрузить список типов товаров');
      }
    });
  }

  // Добавление нового типа товара
  addType(): void {

    this.error.set('');
    this.success.set('');

    const name = this.typeName.value.trim();

    if (this.typeName.invalid || !name || this.saving()) {
      return;
    }

    this.saving.set(true);

    this.catalogService.addType(name).subscribe({
      next: () => {
        this.success.set('Тип товара успешно добавлен');
        this.typeName.reset();
        this.saving.set(false);

        // Обновляем список типов товаров
        this.loadTypes();
      },
      error: (err) => {
        this.error.set(
          err.error?.detail || 'Не удалось добавить тип товара'
        );
        this.saving.set(false);
      }
    });
  }
}
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CatalogBrand } from '../models/catalog-brand';
import { CatalogType } from '../models/catalog-type';
import { CatalogItem } from '../models/catalog-item';
import { PaginatedItems } from '../models/paginated-items';

@Injectable({
  providedIn: 'root'
})
export class Catalog {

  private http = inject(HttpClient);

  private apiUrl = '/api/catalog';
  private apiVersion = '1.0';

  // Получение списка брендов
  getBrands(): Observable<CatalogBrand[]> {
    return this.http.get<CatalogBrand[]>(
      `${this.apiUrl}/catalogbrands?api-version=${this.apiVersion}`
    );
  }

  // Получение списка типов товаров
  getTypes(): Observable<CatalogType[]> {
    return this.http.get<CatalogType[]>(
      `${this.apiUrl}/catalogtypes?api-version=${this.apiVersion}`
    );
  }

  // Получение списка товаров
  getProducts(
    pageIndex: number = 0,
    pageSize: number = 10
  ): Observable<PaginatedItems<CatalogItem>> {
    return this.http.get<PaginatedItems<CatalogItem>>(
      `${this.apiUrl}/items?api-version=${this.apiVersion}&pageIndex=${pageIndex}&pageSize=${pageSize}`
    );
  }

  // Добавление нового бренда
  addBrand(brand: string): Observable<CatalogBrand> {
    return this.http.post<CatalogBrand>(
      `${this.apiUrl}/catalogbrands?api-version=${this.apiVersion}`,
      { brand }
    );
  }

  // Добавление нового типа товара
  addType(type: string): Observable<CatalogType> {
    return this.http.post<CatalogType>(
      `${this.apiUrl}/catalogtypes?api-version=${this.apiVersion}`,
      { type }
    );
  }

  // Добавление нового товара
  addProduct(product: Omit<CatalogItem, 'id' | 'onReorder'>): Observable<void> {
    return this.http.post<void>(
      `${this.apiUrl}/items?api-version=${this.apiVersion}`,
      product
    );
  }
}
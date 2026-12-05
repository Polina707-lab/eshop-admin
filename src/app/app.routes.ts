import { Routes } from '@angular/router';
import { Brands } from './components/brands/brands';
import { Types } from './components/types/types';
import { Products } from './components/products/products';

export const routes: Routes = [
  { path: '', redirectTo: 'brands', pathMatch: 'full' },
  { path: 'brands', component: Brands },
  { path: 'types', component: Types },
  { path: 'products', component: Products },
  { path: '**', redirectTo: 'brands' }
];
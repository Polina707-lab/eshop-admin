import { CatalogBrand } from './catalog-brand';
import { CatalogType } from './catalog-type';

export interface CatalogItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  pictureFileName: string | null;
  catalogTypeId: number;
  catalogBrandId: number;
  catalogType?: CatalogType | null;
  catalogBrand?: CatalogBrand | null;
  availableStock: number;
  restockThreshold: number;
  maxStockThreshold: number;
  onReorder: boolean;
}
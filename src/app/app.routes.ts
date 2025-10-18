import { Routes } from '@angular/router';
import { ProductsListComponent } from './features/products/pages/products-list/products-list.component';
import { ProductDetailComponent } from './features/products/pages/product-detail/product-detail.component';
import { ProductNewComponent } from './features/products/pages/product-new/product-new.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  { path: 'products', component: ProductsListComponent, title: 'Products' },
  { path: 'products/new', component: ProductNewComponent, title: 'New Product' },
  { path: 'products/:id', component: ProductDetailComponent, title: 'Product Detail' },
  { path: '**', redirectTo: 'products' },
];

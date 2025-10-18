import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

const BASE_URL = 'https://dummyjson.com';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  rating: number;
  thumbnail: string;
  images: string[];
  stock?: number;
  reviews?: Review[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Review {
  id: number;
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail?: string;
}

type CategoryApi = string | { name?: string; slug?: string };

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);

  list(limit = 12, skip = 0): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
  }

  search(query: string, limit = 12, skip = 0): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(
      `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
    );
  }

  categories(): Observable<string[]> {
    return this.http
      .get<CategoryApi[]>(`${BASE_URL}/products/categories`)
      .pipe(map(items => items.map(c => typeof c === 'string' ? c : c.name ?? c.slug ?? '')));
  }

  byCategory(category: string, limit = 12, skip = 0): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(
      `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
    );
  }

  product(id: number): Observable<Product> {
    return this.http.get<Product>(`${BASE_URL}/products/${id}`);
  }

  reviews(id: number): Observable<Review[]> {
    return this.http.get<{ reviews: Review[] }>(`${BASE_URL}/products/${id}/reviews`)
      .pipe(map(r => r.reviews ?? []));
  }

  addProduct(body: Partial<Product>): Observable<any> {
    return this.http.post(`${BASE_URL}/products/add`, body);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${BASE_URL}/products/${id}`);
  }
}

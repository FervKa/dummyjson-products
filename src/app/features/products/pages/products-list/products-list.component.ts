import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { ProductsService, Product } from '@/app/core/services/products.service';
import { debounceTime, distinctUntilChanged, startWith, switchMap, combineLatest, map, shareReplay, catchError, of, BehaviorSubject, tap } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatPaginatorModule, MatCardModule, RouterModule,
    MatToolbarModule, MatIconModule, MatChipsModule, MatDividerModule,
    MatButtonModule, MatTooltipModule, MatProgressSpinnerModule
  ],
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsListComponent {
  private api = inject(ProductsService);

  loading = signal(true);

  searchCtrl = new FormControl<string>('', { nonNullable: true });
  categoryCtrl = new FormControl<string | null>(null);
  pageState$ = new BehaviorSubject<{ pageIndex: number; pageSize: number }>({ pageIndex: 0, pageSize: 12 });

  categories$ = this.api.categories().pipe(shareReplay(1));

  data$ = combineLatest([
    this.searchCtrl.valueChanges.pipe(startWith(''), debounceTime(350), distinctUntilChanged()),
    this.categoryCtrl.valueChanges.pipe(startWith(null)),
    this.pageState$
  ]).pipe(
    tap(() => this.loading.set(true)),
    switchMap(([q, cat, { pageIndex, pageSize }]) => {
      const skip = pageIndex * pageSize;
      if (q) {
        return this.api.search(q, pageSize, skip);
      }
      if (cat) {
        return this.api.byCategory(cat, pageSize, skip);
      }
      return this.api.list(pageSize, skip);
    }),
    tap(() => this.loading.set(false)),
    shareReplay(1),
    catchError(err => {
      console.error(err);
      this.loading.set(false);
      return of({ products: [], total: 0, skip: 0, limit: 12 });
    })
  );

  products$ = this.data$.pipe(map(r => r.products as Product[]));
  total$ = this.data$.pipe(map(r => r.total));

  onPage(ev: PageEvent) {
    this.pageState$.next({ pageIndex: ev.pageIndex, pageSize: ev.pageSize });
  }

  trackById(_i: number, p: Product) { return p.id; }
}

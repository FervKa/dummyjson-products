import { Component, ChangeDetectionStrategy, Inject, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product, ProductsService, Review } from '@/app/core/services/products.service';
import { ToastService } from '@/app/core/services/toast.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';

import { map, shareReplay, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-confirm-delete-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>Delete product</h2>
    <mat-dialog-content>
      <p>Are you sure you want to delete <strong>{{ data.title }}</strong>?</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close="cancel">Cancel</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="'confirm'">
        <mat-icon>delete</mat-icon>
        <span>Delete</span>
      </button>
    </mat-dialog-actions>
  `
})
export class ConfirmDeleteDialogComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { title: string }) {}
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule, RouterModule,
    MatToolbarModule, MatIconModule, MatButtonModule,
    MatCardModule, MatChipsModule, MatDividerModule,
    MatTooltipModule, MatProgressSpinnerModule, MatDialogModule,
    ConfirmDeleteDialogComponent
  ],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private api = inject(ProductsService);
  private router = inject(Router);
  private toast = inject(ToastService);
  private dialog = inject(MatDialog);

  loading = signal(true);
  selectedImg = signal<string | null>(null);

  id$ = this.route.paramMap.pipe(map(p => Number(p.get('id'))));

  product = signal<Product | null>(null);

  product$ = this.id$.pipe(
    switchMap(id => this.api.product(id)),
    tap(p => {
      this.selectedImg.set(p.images?.[0] ?? p.thumbnail ?? null);
      this.product.set(p);
      this.loading.set(false);
    }),
    shareReplay(1)
  );

  select(img: string) {
    this.selectedImg.set(img);
  }

  deleteCurrent() {
    const current = this.product();
    if (!current) {
      return;
    }
    this.dialog.open(ConfirmDeleteDialogComponent, {
      data: { title: current.title }
    }).afterClosed().subscribe(result => {
      if (result === 'confirm') {
        this.delete(current.id);
      }
    });
  }

  trackByImage(_index: number, src: string) {
    return src;
  }

  trackByReview(_index: number, review: Review) {
    return review.id ?? _index;
  }

  delete(id: number) {
    this.api.deleteProduct(id).subscribe({
      next: (res) => {
        console.log('DELETE product response:', res);
        this.toast.success('Product deleted');
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error('DELETE product failed:', err);
        this.toast.error('Product could not be deleted');
      }
    });
  }

  back() {
    this.router.navigate(['/products']);
  }
}

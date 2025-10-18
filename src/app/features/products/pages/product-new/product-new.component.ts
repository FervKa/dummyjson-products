import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';

import { ProductsService } from '@/app/core/services/products.service';
import { ToastService } from '@/app/core/services/toast.service';
import { shareReplay } from 'rxjs';

@Component({
  selector: 'app-product-new',
  standalone: true,
  imports: [
    CommonModule, RouterModule, ReactiveFormsModule,
    MatToolbarModule, MatIconModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatCardModule, MatTooltipModule,
  ],
  templateUrl: './product-new.component.html',
  styleUrls: ['./product-new.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductNewComponent {
  private fb = inject(FormBuilder);
  private api = inject(ProductsService);
  private toast = inject(ToastService);
  private router = inject(Router);

  categories$ = this.api.categories().pipe(shareReplay(1));

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2)]],
    price: [0, [Validators.required, Validators.min(0)]],
    brand: ['', [Validators.required]],
    category: ['', [Validators.required]],
    description: ['']
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.api.addProduct(this.form.value).subscribe({
      next: (res) => {
        console.log('CREATE product response:', res);
        this.toast.success('Product created');
        this.router.navigate(['/products']);
      },
      error: (err) => {
        console.error('CREATE product failed:', err);
        this.toast.error('Product could not be created');
      }
    });
  }

  cancel() {
    this.router.navigate(['/products']);
  }

  get f() { return this.form.controls; }
}

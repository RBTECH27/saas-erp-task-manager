import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PurchaseRequestService } from '../../core/services/purchase-request.service';

@Component({
  selector: 'app-display-purchase-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display-pr.component.html',
  styleUrls: ['./display-pr.component.css']
})
export class DisplayPrComponent implements OnInit {

  // =========================
  // STATE
  // =========================
  requests: any[] = [];
  loading = false;

  constructor(
    private prService: PurchaseRequestService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  // =========================
  // INIT
  // =========================
  ngOnInit(): void {
    this.load();
  }

  // =========================
  // LOAD DATA
  // =========================
  load(): void {
    this.loading = true;

    this.prService.getAll().subscribe({
      next: (data) => {
        this.requests = data ?? [];
        this.loading = false;

        // Force UI update (safe after async)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Load PR error:', err);
        this.loading = false;
      }
    });
  }

  // =========================
  // UPDATE (SIMPLE INLINE EDIT)
  // =========================
  update(req: any): void {

    const title = prompt('New title', req.title);

    if (!title || title.trim() === '') return;

    const payload = {
      title: title.trim()
    };

    this.prService.update(req.id, payload).subscribe({
      next: (res) => {

        // Update local state instead of reload (faster UX)
        const index = this.requests.findIndex(r => r.id === req.id);

        if (index !== -1) {
          this.requests[index] = res;
        }
      },
      error: (err) => {
        console.error('❌ Update error:', err);
      }
    });
  }

  // =========================
  // DELETE
  // =========================
  delete(id: number): void {

    const confirmDelete = confirm('Are you sure you want to delete this request?');

    if (!confirmDelete) return;

    this.prService.delete(id).subscribe({
      next: () => {
        // Optimistic UI update
        this.requests = this.requests.filter(r => r.id !== id);
      },
      error: (err) => {
        console.error('❌ Delete error:', err);
      }
    });
  }

  // =========================
  // NAVIGATION
  // =========================
  goBack(): void {
    this.router.navigate(['/operations/employee']);
  }

  // =========================
  // PERFORMANCE OPTIMIZATION
  // =========================
  trackById(index: number, item: any): number {
    return item.id;
  }
}
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../../core/services/user.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-users-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.css']
})
export class UsersDashboardComponent {

  users: any[] = [];
  selectedUser: any = null;
  loading = false;

  constructor(
    private usersService: UsersService,
    private cdr: ChangeDetectorRef,
    private location: Location
  ) {}

  // 👥 ALL USERS
  loadAllUsers() {
    this.loading = true;

    this.selectedUser = null;

    this.usersService.getUsers().subscribe({
      next: (data) => {
        this.users = [...(data || [])];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  // 🔍 ONE USER
  loadUserById(id: number) {
    this.loading = true;

    this.users = [];

    this.usersService.getUserById(id).subscribe({
      next: (data) => {
        this.selectedUser = data ? { ...data } : null;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  // 🔙 RESET VIEW (RECOMMANDÉ)
  resetView() {
    this.users = [];
    this.selectedUser = null;
  }

  // 🔙 NAVIGATION BROWSER (OPTION)
  goBack() {
    this.location.back();
  }

  trackById(index: number, item: any): number {
    return item.id;
  }
}
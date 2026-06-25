import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-operations',
  standalone: true,
  templateUrl: './employee-operations.component.html',
  styleUrls: ['./employee-operations.component.css']
})
export class EmployeeOperationsComponent implements OnInit {

  constructor(private router: Router) {}

  ngOnInit(): void {
    const role = localStorage.getItem('role');

    // 🔐 protection frontend simple
    if (role && role !== 'employee') {
      this.router.navigate(['/operations/admin']);
    }
  }

  goTo(path: string): void {
    this.router.navigate([path]);
  }

  logout(): void {
    // 🧹 clean full session
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');

    this.router.navigate(['/login']);
  }
}
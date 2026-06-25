import { Routes } from '@angular/router';

// 🏠 HOME
import { HomeComponent } from './features/home/home.component';

// 🔐 AUTH
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// 👥 USERS
import { UsersDashboardComponent } from './features/users/users-dashboard/users-dashboard.component';

// 👑 OPERATIONS
import { AdminOperationsComponent } from './features/operations/admin-operations/admin-operations.component';
import { EmployeeOperationsComponent } from './features/operations/employee-operations/employee-operations.component';

// 📋 TASKS
import { CreateTaskComponent } from './features/tasks/create-task/create-task.component';
import { DisplayTasksComponent } from './features/tasks/display-tasks/display-tasks.component';

// 📁 PROJECTS
import { CreateProjectComponent } from './features/projects/create-project/create-project.component';
import { DisplayProjectsComponent } from './features/projects/display-projects/display-projects.component';

// 🛒 PURCHASE REQUESTS
import { CreatePrComponent } from './features/purchase-requests/create-pr.component';
import { DisplayPrComponent } from './features/display-purchase-requests/display-pr.component';

// 📈 PERFORMANCE
import { PerformanceComponent } from './features/performance/performance.component';

// 📊 ANALYTICS (CEO DASHBOARD)
import { CompanyStatisticsComponent } from './features/analytics/company-statistics/company-statistics.component';

export const routes: Routes = [

  // 🏠 HOME
  { path: '', component: HomeComponent },

  // 🔐 AUTH
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // 👥 USERS DASHBOARD
  { path: 'dashboard', component: UsersDashboardComponent },

  // 👑 OPERATIONS
  { path: 'operations/admin', component: AdminOperationsComponent },
  { path: 'operations/employee', component: EmployeeOperationsComponent },

  // 📋 TASKS
  { path: 'tasks/create', component: CreateTaskComponent },
  { path: 'tasks', component: DisplayTasksComponent },

  // 📁 PROJECTS
  { path: 'projects/create', component: CreateProjectComponent },
  { path: 'projects', component: DisplayProjectsComponent },

  // 🛒 PURCHASE REQUESTS
  { path: 'purchase-requests/create', component: CreatePrComponent },
  { path: 'purchase-requests', component: DisplayPrComponent },

  // 📈 PERFORMANCE
  { path: 'performance', component: PerformanceComponent },

  // 📊 ANALYTICS (NEW ERP MODULE ⭐)
  { path: 'analytics/company', component: CompanyStatisticsComponent },

  // 🔁 FALLBACK
  { path: '**', redirectTo: '' }
];
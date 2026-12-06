import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard.component';
import { DetailComponent } from './pages/detail.component';
import { FormComponent } from './pages/form.component';
import { JobDetailComponent } from './pages/job-detail.component';
import { JobFormComponent } from './pages/job-form.component';
import { JobListComponent } from './pages/job-list.component';
import { ListComponent } from './pages/list.component';

const crud = (resource: string): Routes => [
  { path: resource, component: ListComponent, data: { resource } },
  { path: `${resource}/new`, component: FormComponent, data: { resource } },
  { path: `${resource}/:id`, component: DetailComponent, data: { resource } },
  { path: `${resource}/:id/edit`, component: FormComponent, data: { resource } },
];

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  ...['customers', 'vehicles', 'service-bookings', 'technicians'].flatMap(crud),
  { path: 'job-cards', component: JobListComponent },
  { path: 'job-cards/new', component: JobFormComponent },
  { path: 'job-cards/:id', component: JobDetailComponent },
  { path: 'job-cards/:id/edit', component: JobFormComponent },
  { path: 'reports/completed', component: JobListComponent, data: { report: true } },
  { path: '**', redirectTo: 'dashboard' },
];

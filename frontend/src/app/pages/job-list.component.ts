import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { JobCard } from '../core/models';
import { ConfirmDialogComponent, StatusBadgeComponent } from '../shared/shared.components';

@Component({
  standalone: true, imports: [FormsModule, RouterLink, StatusBadgeComponent, ConfirmDialogComponent],
  template: `
  <div class="d-flex justify-content-between mb-3"><h3>{{ report ? 'Completed jobs report' : 'Job cards' }}</h3>
    @if (!report) { <a class="btn btn-primary" routerLink="new">Add job card</a> }</div>
  <input class="form-control mb-3" placeholder="Search" aria-label="Search" [ngModel]="query()" (ngModelChange)="query.set($event)">
  <div class="card table-responsive"><table class="table table-hover mb-0">
    <thead><tr><th>Job card</th><th>Vehicle</th><th>Technician</th><th>Promised</th><th>Estimate (₹)</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>@for (j of filtered(); track j.jobCardId) {
      <tr><td>{{ j.jobCardNumber }}</td><td>{{ j.booking.vehicle.registrationNumber }}</td><td>{{ j.technician.fullName }}</td>
        <td>{{ j.promisedDate }}</td><td>{{ j.labourEstimate }}</td><td><app-status [value]="j.jobStatus!" /></td>
        <td class="text-nowrap">
          <a class="btn btn-sm btn-outline-secondary me-1" [routerLink]="['/job-cards', j.jobCardId]">Details</a>
          @if (j.jobStatus !== 'DELIVERED') { <a class="btn btn-sm btn-outline-primary me-1" [routerLink]="['/job-cards', j.jobCardId, 'edit']">Edit</a> }
          @if (j.jobStatus !== 'COMPLETED' && j.jobStatus !== 'DELIVERED') { <button class="btn btn-sm btn-outline-danger" (click)="target.set(j)">Delete</button> }
        </td></tr>
    } @empty { <tr><td colspan="7" class="text-muted">No job cards found.</td></tr> }</tbody></table></div>
  @if (target(); as t) { <app-confirm [message]="'Delete job card ' + t.jobCardNumber + '?'" (closed)="remove($event)" /> }`,
})
export class JobListComponent {
  private api = inject(ApiService);
  report = !!inject(ActivatedRoute).snapshot.data['report'];
  jobs = signal<JobCard[]>([]);
  query = signal('');
  target = signal<JobCard | null>(null);
  filtered = computed(() => {
    const q = this.query().toLowerCase();
    return this.jobs().filter(j => [j.jobCardNumber, j.booking.vehicle.registrationNumber, j.technician.fullName, j.jobStatus]
      .join(' ').toLowerCase().includes(q));
  });
  constructor() { this.load(); }
  load() { this.api.get<JobCard[]>(this.report ? 'job-cards/completed' : 'job-cards').subscribe(j => this.jobs.set(j)); }
  remove(yes: boolean) {
    const job = this.target();
    this.target.set(null);
    if (yes && job) this.api.delete(`job-cards/${job.jobCardId}`).subscribe(() => this.load());
  }
}

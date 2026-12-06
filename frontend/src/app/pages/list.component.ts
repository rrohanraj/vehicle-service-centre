import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { RESOURCES } from '../core/resources';
import { ConfirmDialogComponent } from '../shared/shared.components';

@Component({
  standalone: true, imports: [FormsModule, RouterLink, ConfirmDialogComponent],
  template: `
  <div class="d-flex justify-content-between mb-3"><h3>{{ res.title }}</h3>
    <a class="btn btn-primary" routerLink="new">Add {{ res.singular.toLowerCase() }}</a></div>
  <input class="form-control mb-3" placeholder="Search" aria-label="Search" [ngModel]="query()" (ngModelChange)="query.set($event)">
  <div class="card table-responsive"><table class="table table-hover mb-0">
    <thead><tr>@for (c of res.columns; track c.label) { <th>{{ c.label }}</th> }<th>Actions</th></tr></thead>
    <tbody>
      @for (row of filtered(); track row[res.id]) {
        <tr>@for (c of res.columns; track c.label) { <td>{{ c.value(row) }}</td> }
          <td class="text-nowrap">
            <a class="btn btn-sm btn-outline-secondary me-1" [routerLink]="[row[res.id]]">Details</a>
            <a class="btn btn-sm btn-outline-primary me-1" [routerLink]="[row[res.id], 'edit']">Edit</a>
            <button class="btn btn-sm btn-outline-danger" (click)="target.set(row)">Delete</button>
          </td></tr>
      } @empty { <tr><td [attr.colspan]="res.columns.length + 1" class="text-muted">No records found.</td></tr> }
    </tbody></table></div>
  @if (target()) { <app-confirm [message]="'Delete this ' + res.singular.toLowerCase() + '?'" (closed)="remove($event)" /> }`,
})
export class ListComponent {
  private api = inject(ApiService);
  res = RESOURCES[inject(ActivatedRoute).snapshot.data['resource']];
  rows = signal<any[]>([]);
  query = signal('');
  target = signal<any>(null);
  filtered = computed(() => {
    const q = this.query().toLowerCase();
    return this.rows().filter(r => this.res.columns.some(c => String(c.value(r) ?? '').toLowerCase().includes(q)));
  });

  constructor() { this.load(); }
  load() { this.api.get<any[]>(this.res.path).subscribe(r => this.rows.set(r)); }
  remove(yes: boolean) {
    const row = this.target();
    this.target.set(null);
    if (yes) this.api.delete(`${this.res.path}/${row[this.res.id]}`).subscribe(() => this.load());
  }
}

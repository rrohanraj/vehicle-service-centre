import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { RESOURCES } from '../core/resources';
import { MapComponent } from '../shared/shared.components';

@Component({
  standalone: true, imports: [RouterLink, MapComponent],
  template: `<h3>{{ res.singular }} details</h3>
  @if (row(); as r) {
    <div class="card card-body mb-3"><dl class="row mb-0">
      @for (f of res.fields; track f.key) {
        <dt class="col-sm-3">{{ f.label }}</dt>
        <dd class="col-sm-9">{{ f.lookup ? f.lookup.label(r[f.key]) : r[f.key] }}</dd>
      }</dl></div>
    @if (res.path === 'customers') { <app-map [address]="r.address" /> }
    <a class="btn btn-primary me-2" routerLink="edit">Edit</a>
  }
  <a class="btn btn-light" [routerLink]="['/', res.path]">Back to list</a>`,
})
export class DetailComponent {
  private route = inject(ActivatedRoute);
  res = RESOURCES[this.route.snapshot.data['resource']];
  row = signal<any>(null);
  constructor() {
    inject(ApiService).get<any>(`${this.res.path}/${this.route.snapshot.paramMap.get('id')}`)
      .subscribe(r => this.row.set(r));
  }
}

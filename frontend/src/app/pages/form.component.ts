import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Field, RESOURCES } from '../core/resources';

@Component({
  standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `
  <h3>{{ id ? 'Edit' : 'Add' }} {{ res.singular.toLowerCase() }}</h3>
  <form class="card card-body" [formGroup]="form" (ngSubmit)="save()" novalidate>
    @for (f of res.fields; track f.key) {
      <div class="mb-3">
        <label class="form-label" [for]="f.key">{{ f.label }}</label>
        @switch (f.type) {
          @case ('select') {
            <select class="form-select" [id]="f.key" [formControlName]="f.key" [class.is-invalid]="invalid(f)">
              <option [ngValue]="null">Select</option>
              @for (o of options()[f.key] ?? []; track o.value) { <option [ngValue]="o.value">{{ o.label }}</option> }
            </select>
          }
          @case ('textarea') { <textarea class="form-control" [id]="f.key" [formControlName]="f.key" [class.is-invalid]="invalid(f)"></textarea> }
          @case ('number') { <input type="number" class="form-control" [id]="f.key" [formControlName]="f.key" [class.is-invalid]="invalid(f)"> }
          @case ('date') { <input type="date" class="form-control" [id]="f.key" [formControlName]="f.key" [class.is-invalid]="invalid(f)"> }
          @default { <input type="text" class="form-control" [id]="f.key" [formControlName]="f.key" [class.is-invalid]="invalid(f)"> }
        }
        @if (f.hint) { <div class="form-text">{{ f.hint }}</div> }
        @if (invalid(f)) { <div class="invalid-feedback d-block">{{ message(f) }}</div> }
      </div>
    }
    <div><button class="btn btn-primary me-2" type="submit">Save {{ res.singular.toLowerCase() }}</button>
      <a class="btn btn-light" [routerLink]="['/', res.path]">Cancel</a></div>
  </form>`,
})
export class FormComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  res = RESOURCES[this.route.snapshot.data['resource']];
  id = this.route.snapshot.paramMap.get('id');
  options = signal<Record<string, { value: unknown; label: string }[]>>({});
  form = new FormGroup<Record<string, FormControl>>(Object.fromEntries(
    this.res.fields.map(f => [f.key, new FormControl(f.key === 'bookingStatus' ? 'SCHEDULED' : null, f.validators ?? [])])));

  constructor() {
    for (const f of this.res.fields) {
      if (f.options) this.setOptions(f.key, f.options.map(o => ({ value: o, label: o })));
      const l = f.lookup;
      if (l) this.api.get<any[]>(l.path).subscribe(rows =>
        this.setOptions(f.key, rows.map(r => ({ value: r[l.id], label: l.label(r) }))));
    }
    if (this.id) this.api.get<any>(`${this.res.path}/${this.id}`).subscribe(row => {
      for (const f of this.res.fields) if (f.lookup) row[f.key] = row[f.key][f.lookup.id];
      this.form.patchValue(row);
    });
  }

  private setOptions(key: string, list: { value: unknown; label: string }[]) {
    this.options.update(o => ({ ...o, [key]: list }));
  }

  invalid(f: Field) { const c = this.form.controls[f.key]; return c.invalid && c.touched; }

  message(f: Field): string {
    const e = this.form.controls[f.key].errors ?? {};
    if (e['required']) return `${f.label} is required`;
    if (e['minlength']) return `${f.label} needs at least ${e['minlength'].requiredLength} characters`;
    if (e['maxlength']) return `${f.label} allows at most ${e['maxlength'].requiredLength} characters`;
    if (e['min']) return `${f.label} must be ${e['min'].min} or more`;
    if (e['max']) return `${f.label} must be ${e['max'].max} or less`;
    if (e['email']) return 'Enter a valid email address';
    return `${f.label} format is invalid`;
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const body: Record<string, any> = this.form.getRawValue();
    for (const f of this.res.fields) if (f.lookup) body[f.key] = { [f.lookup.id]: body[f.key] };
    const call = this.id ? this.api.put(`${this.res.path}/${this.id}`, body) : this.api.post(this.res.path, body);
    call.subscribe(() => this.router.navigate(['/', this.res.path]));
  }
}

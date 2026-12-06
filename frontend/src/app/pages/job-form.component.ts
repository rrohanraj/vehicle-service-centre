import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { JobCard, JobStatus, ServiceBooking, ServiceTask, Technician } from '../core/models';

@Component({
  standalone: true, imports: [ReactiveFormsModule, RouterLink],
  template: `<h3>{{ id ? 'Edit' : 'Add' }} job card</h3>
  <form class="card card-body" [formGroup]="form" (ngSubmit)="save()" novalidate>
    <div class="row g-3">
      <div class="col-md-6"><label class="form-label" for="no">Job card number</label>
        <input id="no" class="form-control" formControlName="jobCardNumber" [class.is-invalid]="bad('jobCardNumber')">
        <div class="invalid-feedback">Required, up to 20 characters</div></div>
      <div class="col-md-6"><label class="form-label" for="bk">Booking</label>
        <select id="bk" class="form-select" formControlName="bookingId" [class.is-invalid]="bad('bookingId')">
          <option [ngValue]="null">Select</option>
          @for (b of bookings(); track b.bookingId) { <option [ngValue]="b.bookingId">{{ b.bookingNumber }} - {{ b.vehicle.registrationNumber }}</option> }
        </select><div class="invalid-feedback">Select a booking</div></div>
      <div class="col-md-6"><label class="form-label" for="tc">Allocate technician</label>
        <select id="tc" class="form-select" formControlName="technicianId" [class.is-invalid]="bad('technicianId')">
          <option [ngValue]="null">Select</option>
          @for (t of technicians(); track t.technicianId) { <option [ngValue]="t.technicianId">{{ t.fullName }} - {{ t.skillArea }} ({{ t.availabilityStatus }})</option> }
        </select><div class="invalid-feedback">Select a technician</div></div>
      <div class="col-md-3"><label class="form-label" for="od">Opened date</label>
        <input id="od" type="date" class="form-control" formControlName="openedDate" [class.is-invalid]="bad('openedDate')">
        <div class="invalid-feedback">Required</div></div>
      <div class="col-md-3"><label class="form-label" for="pd">Promised date</label>
        <input id="pd" type="date" class="form-control" formControlName="promisedDate" [class.is-invalid]="bad('promisedDate')">
        <div class="invalid-feedback">Required</div></div>
    </div>
    <h5 class="mt-4">Service tasks</h5>
    <div formArrayName="serviceTasks">
      @for (g of tasks.controls; track g; let i = $index) {
        <div class="row g-2 mb-2" [formGroupName]="i">
          <div class="col-md-6"><input class="form-control" formControlName="description" aria-label="Task description" placeholder="Task description"
            [class.is-invalid]="g.touched && g.get('description')!.invalid"><div class="invalid-feedback">Required, without the | symbol</div></div>
          <div class="col-md-3"><input type="number" class="form-control" formControlName="cost" aria-label="Task cost" placeholder="Cost (₹)"
            [class.is-invalid]="g.touched && g.get('cost')!.invalid"><div class="invalid-feedback">Enter 0 or more</div></div>
          <div class="col-md-1 form-check mt-2"><input type="checkbox" class="form-check-input" formControlName="done" [id]="'d' + i">
            <label class="form-check-label" [for]="'d' + i">Done</label></div>
          <div class="col-md-2"><button type="button" class="btn btn-outline-danger" (click)="tasks.removeAt(i)">Remove task</button></div>
        </div>
      }
    </div>
    <div><button type="button" class="btn btn-sm btn-outline-primary" (click)="addTask()">Add task</button></div>
    <div class="row g-3 mt-1">
      <div class="col-md-4"><label class="form-label" for="le">Labour estimate (₹)</label>
        <input id="le" type="number" class="form-control" formControlName="labourEstimate" [class.is-invalid]="bad('labourEstimate')">
        <div class="invalid-feedback">Enter an amount from 0 to 99999999.99</div>
        <div class="form-text">With tasks added, the server totals their costs.</div></div>
      <div class="col-md-8"><label class="form-label" for="cn">Completion notes</label>
        <textarea id="cn" class="form-control" formControlName="completionNotes" maxlength="1000"></textarea></div>
    </div>
    <div class="mt-3"><button class="btn btn-primary me-2" type="submit">Save job card</button>
      <a class="btn btn-light" routerLink="/job-cards">Cancel</a></div>
  </form>`,
})
export class JobFormComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  private status?: JobStatus;
  bookings = signal<ServiceBooking[]>([]);
  technicians = signal<Technician[]>([]);
  form = this.fb.group({
    jobCardNumber: ['', [Validators.required, Validators.maxLength(20)]],
    bookingId: [null as number | null, Validators.required],
    technicianId: [null as number | null, Validators.required],
    openedDate: ['', Validators.required],
    promisedDate: ['', Validators.required],
    labourEstimate: [0, [Validators.required, Validators.min(0), Validators.max(99999999.99)]],
    completionNotes: [''],
    serviceTasks: this.fb.array([]),
  });
  get tasks() { return this.form.controls.serviceTasks as FormArray; }

  constructor() {
    this.api.get<Technician[]>('technicians').subscribe(t => this.technicians.set(t));
    this.api.get<ServiceBooking[]>('service-bookings').subscribe(b =>
      this.bookings.set(this.id ? b : b.filter(x => x.bookingStatus === 'SCHEDULED')));
    if (this.id) this.api.get<JobCard>(`job-cards/${this.id}`).subscribe(j => {
      this.status = j.jobStatus;
      j.serviceTasks.forEach(t => this.addTask(t));
      this.form.patchValue({ ...j, bookingId: j.booking.bookingId, technicianId: j.technician.technicianId, serviceTasks: j.serviceTasks });
    });
  }

  addTask(t?: ServiceTask) {
    this.tasks.push(this.fb.group({
      description: [t?.description ?? '', [Validators.required, Validators.pattern(/^[^|]+$/)]],
      cost: [t?.cost ?? 0, [Validators.required, Validators.min(0)]],
      done: [t?.done ?? false],
    }));
  }

  bad(name: string) { const c = this.form.get(name)!; return c.invalid && c.touched; }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const { bookingId, technicianId, ...rest } = this.form.getRawValue();
    const body = { ...rest, jobStatus: this.status, booking: { bookingId }, technician: { technicianId } };
    const call = this.id ? this.api.put<object>(`job-cards/${this.id}`, body) : this.api.post<object>('job-cards', body);
    call.subscribe(() => this.router.navigate(['/job-cards']));
  }
}

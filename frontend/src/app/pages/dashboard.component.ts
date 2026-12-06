import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Dashboard, JobCard, JobStatus } from '../core/models';
import { StatusBadgeComponent } from '../shared/shared.components';

@Component({
  standalone: true, imports: [RouterLink, DatePipe, StatusBadgeComponent],
  template: `
  @if (data(); as d) {
    <section class="hero mb-3">
      <div>
        <h2>Service and track<br><em>every vehicle</em> fast</h2>
        <p>From booking to delivery in one place. {{ d.delayed.length }} delayed and {{ d.upcoming.length }} due soon.</p>
        <a class="cut solid" routerLink="/job-cards/new">New job card</a>
        <a class="cut" routerLink="/service-bookings/new">Book a service</a>
      </div>
      <ol class="flow" aria-label="Service workflow">
        @for (step of flow; track step; let i = $index) { <li [style.--i]="i">{{ step }}</li> }
      </ol>
    </section>

    <nav class="modules mb-4" aria-label="Modules">
      @for (m of modules; track m.link) {
        <a [routerLink]="m.link"><span aria-hidden="true">{{ m.icon }}</span>{{ m.label }}</a>
      }
    </nav>

    <section class="grid-stats mb-4">
      @for (t of tiles(d); track t.label) {
        <a [routerLink]="t.link"><span class="value">{{ t.value }}</span><span class="label">{{ t.label }}</span></a>
      }
    </section>

    <section class="panel mb-4">
      <div class="eyebrow">Live workflow</div>
      <h4>Jobs by <em>stage</em></h4>
      <div class="curve">
        <svg viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 232 C 250 232, 330 150, 500 105 S 780 42, 1000 38" />
        </svg>
        @for (s of stages; track s.status) {
          <a class="node" routerLink="/job-cards" [style.left.%]="s.x" [style.top.%]="s.y">
            <span class="icon" aria-hidden="true">{{ s.icon }}</span>
            <strong>{{ d.jobsByStatus[s.status] }}</strong>
            <small>{{ s.label }}</small>
          </a>
        }
      </div>
    </section>

    <section class="spot mb-4">
      <div class="eyebrow">Job spotlight</div>
      <h4>Active <em>job cards</em></h4>
      @if (active().length) {
        <div class="tabs">
          @for (j of active(); track j.jobCardId) {
            <button type="button" [class.on]="j.jobCardId === current()?.jobCardId" (click)="selected.set(j.jobCardId!)">{{ j.jobCardNumber }}</button>
          }
        </div>
        @if (current(); as j) {
          <div class="sheet">
            <div>
              <app-status [value]="j.jobStatus!" />
              <h5 class="mt-3">{{ j.booking.vehicle.make }} {{ j.booking.vehicle.model }} · {{ j.booking.vehicle.registrationNumber }}</h5>
              <p>{{ j.booking.complaint }}</p>
              <a [routerLink]="['/job-cards', j.jobCardId]">Open job card →</a>
            </div>
            <dl>
              <dt>Customer</dt><dd>{{ j.booking.vehicle.customer.fullName }}</dd>
              <dt>Technician</dt><dd>{{ j.technician.fullName }}</dd>
              <dt>Promised</dt><dd>{{ j.promisedDate | date: 'd MMM y' }}</dd>
              <dt>Estimate</dt><dd>₹{{ j.labourEstimate }}</dd>
              <dt>Tasks done</dt><dd>{{ done(j) }} of {{ j.serviceTasks.length }}</dd>
            </dl>
          </div>
        }
      } @else { <p>No active jobs right now.</p> }
    </section>

    <div class="row g-3">
      @for (box of [{ title: 'Delayed jobs', jobs: d.delayed, color: '#e5484d' }, { title: 'Due in the next 3 days', jobs: d.upcoming, color: '#f5b942' }]; track box.title) {
        <div class="col-lg-6"><div class="panel h-100"><h5>{{ box.title }}</h5>
          @for (j of box.jobs; track j.jobCardId) {
            <a class="job-row" [style.--accent]="box.color" [routerLink]="['/job-cards', j.jobCardId]">
              <span><strong>{{ j.jobCardNumber }}</strong> · {{ j.booking.vehicle.registrationNumber }}</span>
              <small>{{ j.promisedDate | date: 'd MMM' }}</small></a>
          } @empty { <span class="text-muted">All on track.</span> }
        </div></div>
      }
    </div>
  }`,
})
export class DashboardComponent {
  flow = ['Customer & vehicle', 'Service booking', 'Technician allocation', 'Repair tasks', 'Delivery'];
  modules = [
    { label: 'Customers', icon: '👤', link: '/customers' },
    { label: 'Vehicles', icon: '🚘', link: '/vehicles' },
    { label: 'Bookings', icon: '🗓️', link: '/service-bookings' },
    { label: 'Technicians', icon: '🧑‍🔧', link: '/technicians' },
    { label: 'Job cards', icon: '📋', link: '/job-cards' },
    { label: 'Completed', icon: '🏁', link: '/reports/completed' },
  ];
  stages: { status: JobStatus; label: string; icon: string; x: number; y: number }[] = [
    { status: 'OPEN', label: 'Open', icon: '📝', x: 8, y: 68 },
    { status: 'ON_HOLD', label: 'On hold', icon: '⏸️', x: 29, y: 59 },
    { status: 'IN_PROGRESS', label: 'In progress', icon: '🔧', x: 50, y: 30 },
    { status: 'COMPLETED', label: 'Completed', icon: '✅', x: 71, y: 11 },
    { status: 'DELIVERED', label: 'Delivered', icon: '🚗', x: 92, y: 5 },
  ];
  data = signal<Dashboard | null>(null);
  private jobs = signal<JobCard[]>([]);
  selected = signal(0);
  active = computed(() => this.jobs().filter(j => j.jobStatus !== 'COMPLETED' && j.jobStatus !== 'DELIVERED').slice(0, 5));
  current = computed(() => this.active().find(j => j.jobCardId === this.selected()) ?? this.active()[0]);

  constructor() {
    const api = inject(ApiService);
    api.get<Dashboard>('dashboard').subscribe(d => this.data.set(d));
    api.get<JobCard[]>('job-cards').subscribe(j => this.jobs.set(j));
  }

  done(j: JobCard) { return j.serviceTasks.filter(t => t.done).length; }

  tiles(d: Dashboard) {
    return [
      { label: 'Registered customers', value: d.customers, link: '/customers' },
      { label: 'Vehicles on record', value: d.vehicles, link: '/vehicles' },
      { label: 'Service bookings', value: d.bookings, link: '/service-bookings' },
      { label: 'Pending estimate', value: '₹' + d.openEstimate.toLocaleString('en-IN'), link: '/job-cards' },
    ];
  }
}

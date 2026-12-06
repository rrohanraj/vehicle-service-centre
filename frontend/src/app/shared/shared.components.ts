import { Component, inject, input, output } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { GOOGLE_MAPS_KEY } from '../core/config';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar', standalone: true, imports: [RouterLink, RouterLinkActive],
  template: `<nav class="topbar">
    <a class="brand" routerLink="/dashboard"><span>◎</span> TORQUE<b>DESK</b></a>
    @for (l of links; track l[0]) {
      <a [routerLink]="l[0]" routerLinkActive="active">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="l[2]" /></svg>{{ l[1] }}</a>
    }
  </nav>`,
})
export class NavbarComponent {
  links = [
    ['/dashboard', 'Dashboard', 'M3 3h8v8H3zM13 3h8v5h-8zM13 12h8v9h-8zM3 15h8v6H3z'],
    ['/customers', 'Customers', 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-4M16 3a4 4 0 0 1 0 8'],
    ['/vehicles', 'Vehicles', 'M5 17H3v-5l2-5h14l2 5v5h-2M3 12h18M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4'],
    ['/service-bookings', 'Bookings', 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4'],
    ['/technicians', 'Technicians', 'M14 7a4 4 0 0 0 5 5l-8 8a3 3 0 0 1-4-4l8-8M14 7l3-3a4 4 0 0 0-3 8'],
    ['/job-cards', 'Job Cards', 'M9 4h6v3H9zM9 5H5v16h14V5h-4M8 12h8M8 16h5'],
    ['/reports/completed', 'Completed Jobs', 'M22 11v1a10 10 0 1 1-6-9M22 4 12 14l-3-3'],
  ];
}

@Component({
  selector: 'app-status', standalone: true,
  template: `<span class="badge" [class]="'badge ' + color()">{{ value() }}</span>`,
})
export class StatusBadgeComponent {
  value = input.required<string>();
  color(): string {
    const map: Record<string, string> = { OPEN: 'text-bg-primary', IN_PROGRESS: 'text-bg-warning', ON_HOLD: 'text-bg-secondary', COMPLETED: 'text-bg-success', DELIVERED: 'text-bg-dark' };
    return map[this.value()] ?? 'text-bg-info';
  }
}

@Component({
  selector: 'app-confirm', standalone: true,
  template: `<div class="modal d-block" style="background: rgba(0,0,0,.5)" role="dialog" aria-modal="true">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-body">{{ message() }}</div>
      <div class="modal-footer">
        <button class="btn btn-light" (click)="closed.emit(false)">Keep it</button>
        <button class="btn btn-danger" (click)="closed.emit(true)">Delete</button>
      </div></div></div></div>`,
})
export class ConfirmDialogComponent {
  message = input.required<string>();
  closed = output<boolean>();
}

/** Google Maps integration: embedded map plus a directions link for an address. */
@Component({
  selector: 'app-map', standalone: true,
  template: `@if (address()) {
    <div class="map-box mb-3">
      <iframe title="Map of {{ address() }}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" [src]="embedUrl()"></iframe>
      <a class="btn btn-sm btn-outline-primary mt-2" target="_blank" rel="noopener" [href]="directionsUrl()">Get directions on Google Maps</a>
    </div> }`,
})
export class MapComponent {
  private sanitizer = inject(DomSanitizer);
  address = input<string | null | undefined>('');
  embedUrl() {
    const q = encodeURIComponent(this.address() ?? '');
    const url = GOOGLE_MAPS_KEY
      ? `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAPS_KEY}&q=${q}`
      : `https://maps.google.com/maps?q=${q}&output=embed`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
  directionsUrl() { return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(this.address() ?? '')}`; }
}

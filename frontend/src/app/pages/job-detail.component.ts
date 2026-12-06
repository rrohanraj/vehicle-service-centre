import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { jsPDF } from 'jspdf';
import { ApiService } from '../core/api.service';
import { JobCard, JobStatus, NEXT_STATUS } from '../core/models';
import { MapComponent, StatusBadgeComponent } from '../shared/shared.components';

@Component({
  standalone: true, imports: [RouterLink, StatusBadgeComponent, MapComponent],
  template: `@if (job(); as j) {
    <h3>{{ j.jobCardNumber }} <app-status [value]="j.jobStatus!" /></h3>
    <div class="card card-body mb-3"><dl class="row mb-0">
      @for (r of rows(j); track r[0]) { <dt class="col-sm-3">{{ r[0] }}</dt><dd class="col-sm-9">{{ r[1] }}</dd> }</dl></div>
    <div class="card card-body mb-3"><h5>Service tasks</h5>
      <table class="table mb-0"><tbody>
        @for (t of j.serviceTasks; track $index) { <tr><td>{{ t.description }}</td><td>₹{{ t.cost }}</td><td>{{ t.done ? 'Done' : 'Pending' }}</td></tr> }
        @empty { <tr><td class="text-muted">No tasks recorded.</td></tr> }
      </tbody></table></div>
    <div class="card card-body mb-3"><h5>Customer location</h5><app-map [address]="j.booking.vehicle.customer.address" /></div>
    @for (s of next[j.jobStatus!]; track s) { <button class="btn btn-success me-2" (click)="move(s)">Mark {{ s }}</button> }
    @if (j.jobStatus !== 'DELIVERED') { <a class="btn btn-primary me-2" routerLink="edit">Update estimate and tasks</a> }
    <button class="btn btn-outline-dark me-2" (click)="download(j)">Download PDF</button>
  }
  <a class="btn btn-light" routerLink="/job-cards">Back to job cards</a>`,
})
export class JobDetailComponent {
  private api = inject(ApiService);
  private id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  next = NEXT_STATUS;
  job = signal<JobCard | null>(null);
  constructor() { this.api.get<JobCard>(`job-cards/${this.id}`).subscribe(j => this.job.set(j)); }

  move(jobStatus: JobStatus) {
    this.api.patch<JobCard>(`job-cards/${this.id}/status`, { jobStatus }).subscribe(j => this.job.set(j));
  }

  rows(j: JobCard): string[][] {
    const v = j.booking.vehicle;
    return [
      ['Customer', `${v.customer.fullName} (${v.customer.phone})`],
      ['Vehicle', `${v.registrationNumber} - ${v.make} ${v.model}`],
      ['Booking', j.booking.bookingNumber], ['Complaint', j.booking.complaint],
      ['Technician', j.technician.fullName],
      ['Opened', j.openedDate], ['Promised', j.promisedDate],
      ['Labour estimate', `Rs. ${j.labourEstimate}`], ['Completion notes', j.completionNotes || '-'],
    ];
  }

  /** Additional feature: printable job card. */
  download(j: JobCard) {
    const pdf = new jsPDF();
    let y = 20;
    const line = (text: string) => {
      for (const part of pdf.splitTextToSize(text, 180)) {
        if (y > 280) { pdf.addPage(); y = 20; }
        pdf.text(part, 15, y);
        y += 8;
      }
    };
    pdf.setFontSize(16);
    line(`Job Card ${j.jobCardNumber} (${j.jobStatus})`);
    pdf.setFontSize(11);
    this.rows(j).forEach(r => line(`${r[0]}: ${r[1]}`));
    line('Service tasks:');
    j.serviceTasks.forEach(t => line(`- ${t.description}: Rs. ${t.cost} (${t.done ? 'done' : 'pending'})`));
    pdf.save(`${j.jobCardNumber}.pdf`);
  }
}

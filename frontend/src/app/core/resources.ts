import { Validators, ValidatorFn } from '@angular/forms';

export interface Field {
  key: string; label: string; type: 'text' | 'number' | 'date' | 'select' | 'textarea';
  validators?: ValidatorFn[]; hint?: string; options?: string[];
  /** For foreign keys: where to load choices from. */
  lookup?: { path: string; id: string; label: (row: any) => string };
}
export interface Resource {
  path: string; title: string; singular: string; id: string; fields: Field[];
  columns: { label: string; value: (row: any) => unknown }[];
}

const req = Validators.required;
const max = Validators.maxLength;
const phone = [req, Validators.pattern(/^[6-9][0-9]{9}$/)];
const col = (label: string, key: string) => ({ label, value: (r: any) => r[key] });

export const RESOURCES: Record<string, Resource> = {
  customers: {
    path: 'customers', title: 'Customers', singular: 'Customer', id: 'customerId',
    fields: [
      { key: 'customerCode', label: 'Customer code', type: 'text', validators: [req, max(20)] },
      { key: 'fullName', label: 'Full name', type: 'text', validators: [req, Validators.minLength(3), max(100)] },
      { key: 'phone', label: 'Phone', type: 'text', validators: phone, hint: '10 digit mobile number' },
      { key: 'email', label: 'Email', type: 'text', validators: [Validators.email, max(100)] },
      { key: 'address', label: 'Address', type: 'textarea', validators: [max(255)] },
    ],
    columns: [col('Code', 'customerCode'), col('Name', 'fullName'), col('Phone', 'phone'), col('Email', 'email')],
  },
  vehicles: {
    path: 'vehicles', title: 'Vehicles', singular: 'Vehicle', id: 'vehicleId',
    fields: [
      { key: 'registrationNumber', label: 'Registration number', type: 'text', validators: [req, Validators.pattern(/^[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}$/)], hint: 'Capitals, no spaces: KA01AB1234' },
      { key: 'make', label: 'Make', type: 'text', validators: [req, max(50)] },
      { key: 'model', label: 'Model', type: 'text', validators: [req, max(50)] },
      { key: 'year', label: 'Year', type: 'number', validators: [req, Validators.min(1980), Validators.max(new Date().getFullYear() + 1)] },
      { key: 'fuelType', label: 'Fuel type', type: 'select', options: ['PETROL', 'DIESEL', 'CNG', 'ELECTRIC', 'HYBRID'], validators: [req] },
      { key: 'customer', label: 'Owner', type: 'select', validators: [req], lookup: { path: 'customers', id: 'customerId', label: r => `${r.customerCode} - ${r.fullName}` } },
      { key: 'odometerReading', label: 'Odometer (km)', type: 'number', validators: [req, Validators.min(0)] },
    ],
    columns: [col('Registration', 'registrationNumber'), col('Make', 'make'), col('Model', 'model'), { label: 'Owner', value: r => r.customer.fullName }],
  },
  'service-bookings': {
    path: 'service-bookings', title: 'Service Bookings', singular: 'Booking', id: 'bookingId',
    fields: [
      { key: 'bookingNumber', label: 'Booking number', type: 'text', validators: [req, max(20)] },
      { key: 'vehicle', label: 'Vehicle', type: 'select', validators: [req], lookup: { path: 'vehicles', id: 'vehicleId', label: r => `${r.registrationNumber} - ${r.make} ${r.model}` } },
      { key: 'bookingDate', label: 'Booking date', type: 'date', validators: [req] },
      { key: 'preferredDate', label: 'Preferred date', type: 'date', validators: [req] },
      { key: 'complaint', label: 'Complaint', type: 'textarea', validators: [req, Validators.minLength(5), max(500)] },
      { key: 'bookingStatus', label: 'Status', type: 'select', options: ['SCHEDULED', 'CONVERTED', 'CANCELLED'], validators: [req] },
    ],
    columns: [col('Booking', 'bookingNumber'), { label: 'Vehicle', value: r => r.vehicle.registrationNumber }, col('Preferred', 'preferredDate'), col('Status', 'bookingStatus')],
  },
  technicians: {
    path: 'technicians', title: 'Technicians', singular: 'Technician', id: 'technicianId',
    fields: [
      { key: 'technicianCode', label: 'Technician code', type: 'text', validators: [req, max(20)] },
      { key: 'fullName', label: 'Full name', type: 'text', validators: [req, Validators.minLength(3), max(100)] },
      { key: 'skillArea', label: 'Skill area', type: 'text', validators: [req, max(60)] },
      { key: 'phone', label: 'Phone', type: 'text', validators: phone },
      { key: 'availabilityStatus', label: 'Availability', type: 'select', options: ['AVAILABLE', 'BUSY', 'ON_LEAVE'], validators: [req] },
    ],
    columns: [col('Code', 'technicianCode'), col('Name', 'fullName'), col('Skill', 'skillArea'), col('Availability', 'availabilityStatus')],
  },
};

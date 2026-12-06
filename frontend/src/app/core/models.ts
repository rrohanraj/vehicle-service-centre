export type JobStatus = 'OPEN' | 'IN_PROGRESS' | 'ON_HOLD' | 'COMPLETED' | 'DELIVERED';
export const NEXT_STATUS: Record<JobStatus, JobStatus[]> = {
  OPEN: ['IN_PROGRESS', 'ON_HOLD'], IN_PROGRESS: ['ON_HOLD', 'COMPLETED'],
  ON_HOLD: ['IN_PROGRESS'], COMPLETED: ['DELIVERED'], DELIVERED: [],
};
export interface Customer { customerId?: number; customerCode: string; fullName: string; phone: string; email?: string; address?: string; }
export interface Vehicle { vehicleId?: number; registrationNumber: string; make: string; model: string; year: number; fuelType: string; customer: Customer; odometerReading: number; }
export interface ServiceBooking { bookingId?: number; bookingNumber: string; vehicle: Vehicle; bookingDate: string; preferredDate: string; complaint: string; bookingStatus?: string; }
export interface Technician { technicianId?: number; technicianCode: string; fullName: string; skillArea: string; phone: string; availabilityStatus: string; }
export interface ServiceTask { description: string; cost: number; done: boolean; }
export interface JobCard { jobCardId?: number; jobCardNumber: string; booking: ServiceBooking; technician: Technician; openedDate: string; promisedDate: string; labourEstimate: number; jobStatus?: JobStatus; completionNotes?: string; serviceTasks: ServiceTask[]; }
export interface Dashboard { customers: number; vehicles: number; bookings: number; jobsByStatus: Record<JobStatus, number>; delayed: JobCard[]; upcoming: JobCard[]; openEstimate: number; }

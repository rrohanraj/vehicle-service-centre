package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class JobCardService extends AbstractCrudService<JobCard> {
    private final JobCardRepository repo;
    private final ServiceBookingService bookings;
    private final TechnicianService technicians;

    public JobCardService(JobCardRepository repo, ServiceBookingService bookings, TechnicianService technicians) {
        super(repo, "Job card");
        this.repo = repo;
        this.bookings = bookings;
        this.technicians = technicians;
    }

    @Override
    protected void validate(JobCard job, JobCard existing) {
        reject(repo.existsByJobCardNumberIgnoreCaseAndJobCardIdNot(job.getJobCardNumber(), idOrNone(job)),
                "Job card number already exists");
        reject(job.getPromisedDate().isBefore(job.getOpenedDate()), "Promised date cannot be before opened date");

        ServiceBooking booking = bookings.findById(job.getBooking().getBookingId());
        Technician technician = technicians.findById(job.getTechnician().getTechnicianId());
        reject(repo.existsByBookingBookingIdAndJobCardIdNot(booking.getId(), idOrNone(job)),
                "This booking already has a job card");

        if (existing == null) {
            reject(booking.getBookingStatus() == BookingStatus.CANCELLED, "Booking is cancelled");
            job.setJobStatus(JobStatus.OPEN);
            booking.setBookingStatus(BookingStatus.CONVERTED);
        } else {
            reject(existing.getJobStatus() == JobStatus.DELIVERED, "Delivered job cards cannot be changed");
            reject(!existing.getBooking().getId().equals(booking.getId()), "Booking of a job card cannot be changed");
            if (job.getJobStatus() == null) job.setJobStatus(existing.getJobStatus());
            checkTransition(existing.getJobStatus(), job.getJobStatus());
        }

        boolean newAllocation = existing == null || !existing.getTechnician().getId().equals(technician.getId());
        reject(newAllocation && technician.getAvailabilityStatus() == Availability.ON_LEAVE,
                "Technician is on leave");

        if (job.getServiceTasks() != null && !job.getServiceTasks().isEmpty()) {
            job.setLabourEstimate(job.getServiceTasks().stream()
                    .map(ServiceTask::cost)
                    .reduce(BigDecimal.ZERO, BigDecimal::add));
        }
        checkTasksDone(job, job.getJobStatus());
        job.setBooking(booking);
        job.setTechnician(technician);
    }

    @Transactional
    public JobCard changeStatus(Long id, JobStatus target) {
        JobCard job = findById(id);
        reject(target == job.getJobStatus(), "Job card already has this status");
        checkTransition(job.getJobStatus(), target);
        checkTasksDone(job, target);
        job.setJobStatus(target);
        return repo.save(job);
    }

    private void checkTransition(JobStatus from, JobStatus to) {
        reject(from != to && !from.canMoveTo(to), "Status cannot move from " + from + " to " + to);
    }

    private void checkTasksDone(JobCard job, JobStatus status) {
        reject(status.isFinished() && job.getServiceTasks() != null
                && job.getServiceTasks().stream().anyMatch(t -> !t.done()),
                "Mark all service tasks done before completing the job");
    }

    @Override
    protected void beforeDelete(JobCard job) {
        reject(job.getJobStatus().isFinished(), "Completed or delivered job cards cannot be deleted");
        job.getBooking().setBookingStatus(BookingStatus.SCHEDULED);
    }
}

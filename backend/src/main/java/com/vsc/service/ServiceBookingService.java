package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ServiceBookingService extends AbstractCrudService<ServiceBooking> {
    private final ServiceBookingRepository repo;
    private final VehicleService vehicles;
    private final JobCardRepository jobCards;

    public ServiceBookingService(ServiceBookingRepository repo, VehicleService vehicles, JobCardRepository jobCards) {
        super(repo, "Service booking");
        this.repo = repo;
        this.vehicles = vehicles;
        this.jobCards = jobCards;
    }

    @Override
    protected void validate(ServiceBooking b, ServiceBooking existing) {
        reject(repo.existsByBookingNumberIgnoreCaseAndBookingIdNot(b.getBookingNumber(), idOrNone(b)),
                "Booking number already exists");
        reject(b.getPreferredDate().isBefore(b.getBookingDate()), "Preferred date cannot be before booking date");
        boolean converted = existing != null && jobCards.existsByBookingBookingId(existing.getId());
        reject(converted && b.getBookingStatus() == BookingStatus.CANCELLED,
                "A booking with a job card cannot be cancelled");
        if (converted) b.setBookingStatus(BookingStatus.CONVERTED);
        else if (b.getBookingStatus() != BookingStatus.CANCELLED) b.setBookingStatus(BookingStatus.SCHEDULED);
        b.setVehicle(vehicles.findById(b.getVehicle().getVehicleId()));
    }

    @Override
    protected void beforeDelete(ServiceBooking b) {
        reject(jobCards.existsByBookingBookingId(b.getId()), "Booking has a job card and cannot be deleted");
    }
}

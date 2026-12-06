package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VehicleService extends AbstractCrudService<Vehicle> {
    private final VehicleRepository repo;
    private final CustomerService customers;
    private final ServiceBookingRepository bookings;

    public VehicleService(VehicleRepository repo, CustomerService customers, ServiceBookingRepository bookings) {
        super(repo, "Vehicle");
        this.repo = repo;
        this.customers = customers;
        this.bookings = bookings;
    }

    @Override
    protected void validate(Vehicle v, Vehicle existing) {
        reject(repo.existsByRegistrationNumberIgnoreCaseAndVehicleIdNot(v.getRegistrationNumber(), idOrNone(v)),
                "Vehicle registration number already exists");
        reject(v.getYear() > LocalDate.now().getYear() + 1, "Vehicle year cannot be in the future");
        v.setCustomer(customers.findById(v.getCustomer().getCustomerId()));
    }

    @Override
    protected void beforeDelete(Vehicle v) {
        reject(bookings.existsByVehicleVehicleId(v.getId()), "Vehicle has bookings and cannot be deleted");
    }
}

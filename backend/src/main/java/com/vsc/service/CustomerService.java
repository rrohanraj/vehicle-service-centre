package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CustomerService extends AbstractCrudService<Customer> {
    private final CustomerRepository repo;
    private final VehicleRepository vehicles;

    public CustomerService(CustomerRepository repo, VehicleRepository vehicles) {
        super(repo, "Customer");
        this.repo = repo;
        this.vehicles = vehicles;
    }

    @Override
    protected void validate(Customer c, Customer existing) {
        reject(repo.existsByCustomerCodeIgnoreCaseAndCustomerIdNot(c.getCustomerCode(), idOrNone(c)),
                "Customer code already exists");
    }

    @Override
    protected void beforeDelete(Customer c) {
        reject(vehicles.existsByCustomerCustomerId(c.getId()), "Customer has vehicles and cannot be deleted");
    }
}

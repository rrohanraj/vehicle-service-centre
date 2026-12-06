package com.vsc.repository;

import com.vsc.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {
    boolean existsByRegistrationNumberIgnoreCaseAndVehicleIdNot(String reg, Long id);
    boolean existsByCustomerCustomerId(Long customerId);
}

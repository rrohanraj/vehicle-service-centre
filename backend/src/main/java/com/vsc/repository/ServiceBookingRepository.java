package com.vsc.repository;

import com.vsc.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceBookingRepository extends JpaRepository<ServiceBooking, Long> {
    boolean existsByBookingNumberIgnoreCaseAndBookingIdNot(String number, Long id);
    boolean existsByVehicleVehicleId(Long vehicleId);
}

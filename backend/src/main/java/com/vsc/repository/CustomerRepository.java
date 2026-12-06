package com.vsc.repository;

import com.vsc.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    boolean existsByCustomerCodeIgnoreCaseAndCustomerIdNot(String code, Long id);
}

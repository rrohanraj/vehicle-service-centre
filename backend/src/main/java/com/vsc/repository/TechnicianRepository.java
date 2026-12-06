package com.vsc.repository;

import com.vsc.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TechnicianRepository extends JpaRepository<Technician, Long> {
    boolean existsByTechnicianCodeIgnoreCaseAndTechnicianIdNot(String code, Long id);
}

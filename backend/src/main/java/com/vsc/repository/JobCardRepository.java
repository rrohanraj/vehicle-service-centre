package com.vsc.repository;

import com.vsc.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Collection;
import java.util.List;

public interface JobCardRepository extends JpaRepository<JobCard, Long> {
    boolean existsByJobCardNumberIgnoreCaseAndJobCardIdNot(String number, Long id);
    boolean existsByBookingBookingId(Long bookingId);
    boolean existsByBookingBookingIdAndJobCardIdNot(Long bookingId, Long id);
    boolean existsByTechnicianTechnicianId(Long technicianId);
    List<JobCard> findByJobStatusIn(Collection<JobStatus> statuses);
}

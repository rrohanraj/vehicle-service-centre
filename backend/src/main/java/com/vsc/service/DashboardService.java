package com.vsc.service;

import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DashboardService {
    private final CustomerRepository customers;
    private final VehicleRepository vehicles;
    private final ServiceBookingRepository bookings;
    private final JobCardRepository jobCards;

    public DashboardService(CustomerRepository customers, VehicleRepository vehicles,
                            ServiceBookingRepository bookings, JobCardRepository jobCards) {
        this.customers = customers;
        this.vehicles = vehicles;
        this.bookings = bookings;
        this.jobCards = jobCards;
    }

    public Map<String, Object> summary() {
        List<JobCard> all = jobCards.findAll();
        LocalDate today = LocalDate.now();

        Map<JobStatus, Long> byStatus = new EnumMap<>(JobStatus.class);
        for (JobStatus s : JobStatus.values()) byStatus.put(s, 0L);
        all.forEach(j -> byStatus.merge(j.getJobStatus(), 1L, Long::sum));

        List<JobCard> pending = all.stream()
                .filter(j -> !j.getJobStatus().isFinished())
                .sorted(Comparator.comparing(JobCard::getPromisedDate))
                .toList();

        return Map.of(
                "customers", customers.count(),
                "vehicles", vehicles.count(),
                "bookings", bookings.count(),
                "jobsByStatus", byStatus,
                "delayed", pending.stream().filter(j -> j.getPromisedDate().isBefore(today)).toList(),
                "upcoming", pending.stream()
                        .filter(j -> !j.getPromisedDate().isBefore(today)
                                && !j.getPromisedDate().isAfter(today.plusDays(3)))
                        .toList(),
                "openEstimate", pending.stream().map(JobCard::getLabourEstimate)
                        .reduce(BigDecimal.ZERO, BigDecimal::add));
    }

    public List<JobCard> completed() {
        return jobCards.findByJobStatusIn(List.of(JobStatus.COMPLETED, JobStatus.DELIVERED));
    }
}

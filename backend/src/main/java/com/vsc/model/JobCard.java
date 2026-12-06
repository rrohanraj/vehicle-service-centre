package com.vsc.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "job_card")
public class JobCard extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long jobCardId;

    @NotBlank(message = "Job card number is required") @Column(nullable = false, unique = true) @Size(max = 20)
    private String jobCardNumber;

    @NotNull(message = "Booking is required") @OneToOne(optional = false) @JoinColumn(name = "booking_id", unique = true)
    private ServiceBooking booking;

    @NotNull(message = "Technician is required") @ManyToOne(optional = false) @JoinColumn(name = "technician_id")
    private Technician technician;

    @NotNull(message = "Opened date is required") @Column(nullable = false)
    private LocalDate openedDate;

    @NotNull(message = "Promised date is required") @Column(nullable = false)
    private LocalDate promisedDate;

    @NotNull(message = "Labour estimate is required") @DecimalMin(value = "0.00", message = "Estimate cannot be negative") @Digits(integer = 8, fraction = 2, message = "Estimate is out of range") @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal labourEstimate;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private JobStatus jobStatus;

    @Size(max = 1000) @Column(length = 1000)
    private String completionNotes;

    @Convert(converter = ServiceTaskConverter.class) @Column(columnDefinition = "TEXT")
    private List<@jakarta.validation.Valid ServiceTask> serviceTasks;

    public Long getJobCardId() { return jobCardId; }
    public void setJobCardId(Long jobCardId) { this.jobCardId = jobCardId; }
    public String getJobCardNumber() { return jobCardNumber; }
    public void setJobCardNumber(String jobCardNumber) { this.jobCardNumber = jobCardNumber; }
    public ServiceBooking getBooking() { return booking; }
    public void setBooking(ServiceBooking booking) { this.booking = booking; }
    public Technician getTechnician() { return technician; }
    public void setTechnician(Technician technician) { this.technician = technician; }
    public LocalDate getOpenedDate() { return openedDate; }
    public void setOpenedDate(LocalDate openedDate) { this.openedDate = openedDate; }
    public LocalDate getPromisedDate() { return promisedDate; }
    public void setPromisedDate(LocalDate promisedDate) { this.promisedDate = promisedDate; }
    public BigDecimal getLabourEstimate() { return labourEstimate; }
    public void setLabourEstimate(BigDecimal labourEstimate) { this.labourEstimate = labourEstimate; }
    public JobStatus getJobStatus() { return jobStatus; }
    public void setJobStatus(JobStatus jobStatus) { this.jobStatus = jobStatus; }
    public String getCompletionNotes() { return completionNotes; }
    public void setCompletionNotes(String completionNotes) { this.completionNotes = completionNotes; }
    public List<@jakarta.validation.Valid ServiceTask> getServiceTasks() { return serviceTasks; }
    public void setServiceTasks(List<@jakarta.validation.Valid ServiceTask> serviceTasks) { this.serviceTasks = serviceTasks; }
    @Override @JsonIgnore
    public Long getId() { return jobCardId; }
    @Override
    public void setId(Long id) { this.jobCardId = id; }
}

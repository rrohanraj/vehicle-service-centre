package com.vsc.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "service_booking")
public class ServiceBooking extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long bookingId;

    @NotBlank(message = "Booking number is required") @Column(nullable = false, unique = true) @Size(max = 20)
    private String bookingNumber;

    @NotNull(message = "Vehicle is required") @ManyToOne(optional = false) @JoinColumn(name = "vehicle_id")
    private Vehicle vehicle;

    @NotNull(message = "Booking date is required") @Column(nullable = false)
    private LocalDate bookingDate;

    @NotNull(message = "Preferred date is required") @Column(nullable = false)
    private LocalDate preferredDate;

    @NotBlank(message = "Complaint is required") @Column(nullable = false) @Size(min = 5, max = 500, message = "Complaint must be 5-500 characters")
    private String complaint;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private BookingStatus bookingStatus;

    public Long getBookingId() { return bookingId; }
    public void setBookingId(Long bookingId) { this.bookingId = bookingId; }
    public String getBookingNumber() { return bookingNumber; }
    public void setBookingNumber(String bookingNumber) { this.bookingNumber = bookingNumber; }
    public Vehicle getVehicle() { return vehicle; }
    public void setVehicle(Vehicle vehicle) { this.vehicle = vehicle; }
    public LocalDate getBookingDate() { return bookingDate; }
    public void setBookingDate(LocalDate bookingDate) { this.bookingDate = bookingDate; }
    public LocalDate getPreferredDate() { return preferredDate; }
    public void setPreferredDate(LocalDate preferredDate) { this.preferredDate = preferredDate; }
    public String getComplaint() { return complaint; }
    public void setComplaint(String complaint) { this.complaint = complaint; }
    public BookingStatus getBookingStatus() { return bookingStatus; }
    public void setBookingStatus(BookingStatus bookingStatus) { this.bookingStatus = bookingStatus; }
    @Override @JsonIgnore
    public Long getId() { return bookingId; }
    @Override
    public void setId(Long id) { this.bookingId = id; }
}

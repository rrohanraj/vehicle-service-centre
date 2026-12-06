package com.vsc.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "vehicle")
public class Vehicle extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vehicleId;

    @NotBlank(message = "Registration number is required") @Column(nullable = false, unique = true) @Pattern(regexp = "[A-Z]{2}[0-9]{1,2}[A-Z]{0,3}[0-9]{4}", message = "Use a format like KA01AB1234")
    private String registrationNumber;

    @NotBlank(message = "Make is required") @Column(nullable = false) @Size(max = 50)
    private String make;

    @NotBlank(message = "Model is required") @Column(nullable = false) @Size(max = 50)
    private String model;

    @NotNull(message = "Year is required") @Min(value = 1980, message = "Year must be 1980 or later") @Column(name = "model_year", nullable = false)
    private Integer year;

    @NotNull(message = "Fuel type is required") @Enumerated(EnumType.STRING) @Column(nullable = false)
    private FuelType fuelType;

    @NotNull(message = "Customer is required") @ManyToOne(optional = false) @JoinColumn(name = "customer_id")
    private Customer customer;

    @NotNull(message = "Odometer reading is required") @Min(value = 0, message = "Odometer cannot be negative") @Column(nullable = false)
    private Integer odometerReading;

    public Long getVehicleId() { return vehicleId; }
    public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }
    public String getRegistrationNumber() { return registrationNumber; }
    public void setRegistrationNumber(String registrationNumber) { this.registrationNumber = registrationNumber; }
    public String getMake() { return make; }
    public void setMake(String make) { this.make = make; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }
    public FuelType getFuelType() { return fuelType; }
    public void setFuelType(FuelType fuelType) { this.fuelType = fuelType; }
    public Customer getCustomer() { return customer; }
    public void setCustomer(Customer customer) { this.customer = customer; }
    public Integer getOdometerReading() { return odometerReading; }
    public void setOdometerReading(Integer odometerReading) { this.odometerReading = odometerReading; }
    @Override @JsonIgnore
    public Long getId() { return vehicleId; }
    @Override
    public void setId(Long id) { this.vehicleId = id; }
}

package com.vsc.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "technician")
public class Technician extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long technicianId;

    @NotBlank(message = "Technician code is required") @Column(nullable = false, unique = true) @Size(max = 20)
    private String technicianCode;

    @NotBlank(message = "Full name is required") @Column(nullable = false) @Size(min = 3, max = 100, message = "Full name must be 3-100 characters")
    private String fullName;

    @NotBlank(message = "Skill area is required") @Column(nullable = false) @Size(max = 60)
    private String skillArea;

    @NotBlank(message = "Phone is required") @Pattern(regexp = "[6-9][0-9]{9}", message = "Phone must be a 10 digit mobile number") @Column(nullable = false)
    private String phone;

    @NotNull(message = "Availability is required") @Enumerated(EnumType.STRING) @Column(nullable = false)
    private Availability availabilityStatus;

    public Long getTechnicianId() { return technicianId; }
    public void setTechnicianId(Long technicianId) { this.technicianId = technicianId; }
    public String getTechnicianCode() { return technicianCode; }
    public void setTechnicianCode(String technicianCode) { this.technicianCode = technicianCode; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getSkillArea() { return skillArea; }
    public void setSkillArea(String skillArea) { this.skillArea = skillArea; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public Availability getAvailabilityStatus() { return availabilityStatus; }
    public void setAvailabilityStatus(Availability availabilityStatus) { this.availabilityStatus = availabilityStatus; }
    @Override @JsonIgnore
    public Long getId() { return technicianId; }
    @Override
    public void setId(Long id) { this.technicianId = id; }
}

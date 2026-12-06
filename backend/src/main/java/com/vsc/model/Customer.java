package com.vsc.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "customer")
public class Customer extends BaseEntity {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long customerId;

    @NotBlank(message = "Customer code is required") @Column(nullable = false, unique = true) @Size(max = 20)
    private String customerCode;

    @NotBlank(message = "Full name is required") @Column(nullable = false) @Size(min = 3, max = 100, message = "Full name must be 3-100 characters")
    private String fullName;

    @NotBlank(message = "Phone is required") @Pattern(regexp = "[6-9][0-9]{9}", message = "Phone must be a 10 digit mobile number") @Column(nullable = false)
    private String phone;

    @Email(message = "Email format is invalid") @Size(max = 100)
    private String email;

    @Size(max = 255)
    private String address;

    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
    public String getCustomerCode() { return customerCode; }
    public void setCustomerCode(String customerCode) { this.customerCode = customerCode; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    @Override @JsonIgnore
    public Long getId() { return customerId; }
    @Override
    public void setId(Long id) { this.customerId = id; }
}

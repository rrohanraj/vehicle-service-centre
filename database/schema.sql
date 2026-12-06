CREATE DATABASE IF NOT EXISTS vehicle_service;
USE vehicle_service;

CREATE TABLE customer (
  customer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  customer_code VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(10) NOT NULL,
  email VARCHAR(100),
  address VARCHAR(255)
) ENGINE=InnoDB;

CREATE TABLE vehicle (
  vehicle_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  registration_number VARCHAR(15) NOT NULL UNIQUE,
  make VARCHAR(50) NOT NULL,
  model VARCHAR(50) NOT NULL,
  model_year INT NOT NULL,
  fuel_type VARCHAR(20) NOT NULL,
  customer_id BIGINT NOT NULL,
  odometer_reading INT NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customer(customer_id)
) ENGINE=InnoDB;

CREATE TABLE service_booking (
  booking_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  booking_number VARCHAR(20) NOT NULL UNIQUE,
  vehicle_id BIGINT NOT NULL,
  booking_date DATE NOT NULL,
  preferred_date DATE NOT NULL,
  complaint VARCHAR(500) NOT NULL,
  booking_status VARCHAR(20) NOT NULL,
  FOREIGN KEY (vehicle_id) REFERENCES vehicle(vehicle_id)
) ENGINE=InnoDB;

CREATE TABLE technician (
  technician_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  technician_code VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  skill_area VARCHAR(60) NOT NULL,
  phone VARCHAR(10) NOT NULL,
  availability_status VARCHAR(20) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE job_card (
  job_card_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  job_card_number VARCHAR(20) NOT NULL UNIQUE,
  booking_id BIGINT NOT NULL UNIQUE,
  technician_id BIGINT NOT NULL,
  opened_date DATE NOT NULL,
  promised_date DATE NOT NULL,
  labour_estimate DECIMAL(10,2) NOT NULL,
  job_status VARCHAR(20) NOT NULL,
  completion_notes VARCHAR(1000),
  service_tasks TEXT,
  FOREIGN KEY (booking_id) REFERENCES service_booking(booking_id),
  FOREIGN KEY (technician_id) REFERENCES technician(technician_id)
) ENGINE=InnoDB;

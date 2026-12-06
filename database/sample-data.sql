USE vehicle_service;

INSERT INTO customer (customer_id, customer_code, full_name, phone, email, address) VALUES
(1,'CUS001','Rahul Menon','9845012301','rahul.menon@example.com','24, 3rd Cross, Yelahanka New Town, Bengaluru 560064'),
(2,'CUS002','Priya Nair','9740123402','priya.nair@example.com','112, 5th Main, Indiranagar, Bengaluru 560038'),
(3,'CUS003','Arjun Reddy','9886234503','arjun.reddy@example.com','7, Lake View Road, Hebbal, Bengaluru 560024'),
(4,'CUS004','Sneha Kulkarni','9900345604','sneha.kulkarni@example.com','58, 2nd Stage, Rajajinagar, Bengaluru 560010'),
(5,'CUS005','Vikram Shetty','9880456705','vikram.shetty@example.com','19, HSR Layout Sector 2, Bengaluru 560102'),
(6,'CUS006','Ananya Iyer','8105567806','ananya.iyer@example.com','302, Brigade Road, Ashok Nagar, Bengaluru 560001'),
(7,'CUS007','Mohammed Imran','9591678907','imran.m@example.com','41, Jayanagar 4th Block, Bengaluru 560011'),
(8,'CUS008','Kavitha Gowda','9449789008','kavitha.gowda@example.com','15, Whitefield Main Road, Bengaluru 560066');

INSERT INTO vehicle (vehicle_id, registration_number, make, model, model_year, fuel_type, customer_id, odometer_reading) VALUES
(1,'KA01AB1234','Maruti Suzuki','Swift',2021,'PETROL',1,32450),
(2,'KA03MN4521','Hyundai','Creta',2022,'DIESEL',2,21800),
(3,'KA04PQ7788','Tata','Nexon EV',2023,'ELECTRIC',3,12600),
(4,'KA05CD5678','Honda','City',2020,'PETROL',4,48900),
(5,'KA02EF9012','Toyota','Innova Crysta',2019,'DIESEL',5,76200),
(6,'KA51GH3456','Mahindra','XUV700',2024,'DIESEL',6,8400),
(7,'KA01JK6677','Maruti Suzuki','Ertiga CNG',2021,'CNG',7,41300),
(8,'KA53LM8899','Kia','Seltos',2022,'PETROL',8,27100),
(9,'KA04RS1122','Toyota','Hyryder',2023,'HYBRID',1,15700),
(10,'KA09TU3344','Hyundai','i20',2018,'PETROL',2,62500);

INSERT INTO technician (technician_id, technician_code, full_name, skill_area, phone, availability_status) VALUES
(1,'TEC001','Suresh Kumar','Brakes and Suspension','9741001101','AVAILABLE'),
(2,'TEC002','Manjunath Rao','Engine and Transmission','9741001102','BUSY'),
(3,'TEC003','Deepak Naik','Electrical and EV','9741001103','AVAILABLE'),
(4,'TEC004','Lakshmi Devi','AC and Cooling','9741001104','ON_LEAVE'),
(5,'TEC005','Ganesh Patil','Body and Paint','9741001105','AVAILABLE');

INSERT INTO service_booking (booking_id, booking_number, vehicle_id, booking_date, preferred_date, complaint, booking_status) VALUES
(1,'BKG001',1,CURDATE() - INTERVAL 8 DAY,CURDATE() - INTERVAL 7 DAY,'Brake noise while stopping and soft pedal','CONVERTED'),
(2,'BKG002',2,CURDATE() - INTERVAL 7 DAY,CURDATE() - INTERVAL 6 DAY,'Periodic 20,000 km service due','CONVERTED'),
(3,'BKG003',3,CURDATE() - INTERVAL 6 DAY,CURDATE() - INTERVAL 5 DAY,'Charging port warning light on dashboard','CONVERTED'),
(4,'BKG004',4,CURDATE() - INTERVAL 15 DAY,CURDATE() - INTERVAL 14 DAY,'AC not cooling properly','CONVERTED'),
(5,'BKG005',5,CURDATE() - INTERVAL 20 DAY,CURDATE() - INTERVAL 19 DAY,'Engine vibration at idle','CONVERTED'),
(6,'BKG006',6,CURDATE() - INTERVAL 3 DAY,CURDATE() - INTERVAL 2 DAY,'Front bumper dent repair and repaint','CONVERTED'),
(7,'BKG007',7,CURDATE(),CURDATE() + INTERVAL 1 DAY,'CNG kit leak smell, general check','SCHEDULED'),
(8,'BKG008',8,CURDATE(),CURDATE() + INTERVAL 2 DAY,'Wheel alignment and balancing','SCHEDULED'),
(9,'BKG009',9,CURDATE() + INTERVAL 1 DAY,CURDATE() + INTERVAL 3 DAY,'Hybrid battery health check','SCHEDULED'),
(10,'BKG010',10,CURDATE() - INTERVAL 4 DAY,CURDATE() - INTERVAL 3 DAY,'Customer relocated, service cancelled','CANCELLED');

INSERT INTO job_card (job_card_id, job_card_number, booking_id, technician_id, opened_date, promised_date, labour_estimate, job_status, completion_notes, service_tasks) VALUES
(1,'JOB001',1,1,CURDATE() - INTERVAL 7 DAY,CURDATE() - INTERVAL 1 DAY,3300.00,'IN_PROGRESS',NULL,
 'Replace front brake pads|1800.00|true\nResurface brake discs|900.00|false\nBrake fluid flush|600.00|false'),
(2,'JOB002',2,2,CURDATE() - INTERVAL 6 DAY,CURDATE() + INTERVAL 2 DAY,2650.00,'OPEN',NULL,
 'Engine oil and filter change|1450.00|false\nAir filter replacement|450.00|false\nGeneral inspection|750.00|false'),
(3,'JOB003',3,3,CURDATE() - INTERVAL 5 DAY,CURDATE() + INTERVAL 5 DAY,4200.00,'ON_HOLD','Waiting for customer approval on charging module',
 'Diagnostic scan|700.00|true\nCharging port inspection|1500.00|true\nReplace charging module|2000.00|false'),
(4,'JOB004',4,4,CURDATE() - INTERVAL 14 DAY,CURDATE() - INTERVAL 9 DAY,3050.00,'COMPLETED','AC gas refilled and condenser cleaned. Cooling checked at 8 degrees.',
 'AC gas refill|1800.00|true\nCondenser cleaning|850.00|true\nCabin filter replacement|400.00|true'),
(5,'JOB005',5,2,CURDATE() - INTERVAL 19 DAY,CURDATE() - INTERVAL 12 DAY,5700.00,'DELIVERED','Engine mounts replaced. Vibration resolved. Vehicle delivered to customer.',
 'Replace engine mounts|3600.00|true\nTune up and idle adjustment|1500.00|true\nRoad test|600.00|true'),
(6,'JOB006',6,5,CURDATE() - INTERVAL 2 DAY,CURDATE() + INTERVAL 1 DAY,6400.00,'IN_PROGRESS',NULL,
 'Dent removal|2400.00|true\nPrimer and base coat|2200.00|false\nClear coat and polish|1800.00|false');

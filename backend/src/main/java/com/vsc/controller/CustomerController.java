package com.vsc.controller;

import com.vsc.model.*;
import com.vsc.service.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customers")
public class CustomerController extends AbstractCrudController<Customer> {
    public CustomerController(CustomerService service) { super(service); }
}

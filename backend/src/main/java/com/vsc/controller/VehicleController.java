package com.vsc.controller;

import com.vsc.model.*;
import com.vsc.service.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController extends AbstractCrudController<Vehicle> {
    public VehicleController(VehicleService service) { super(service); }
}

package com.vsc.controller;

import com.vsc.model.*;
import com.vsc.service.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** Inherited REST endpoints: GET, GET by id, POST, PUT, DELETE. */
public abstract class AbstractCrudController<T extends BaseEntity> {
    private final CrudOperations<T> service;

    protected AbstractCrudController(CrudOperations<T> service) { this.service = service; }

    @GetMapping
    public List<T> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public T one(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public T create(@Valid @RequestBody T body) { return service.create(body); }

    @PutMapping("/{id}")
    public T update(@PathVariable Long id, @Valid @RequestBody T body) { return service.update(id, body); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}

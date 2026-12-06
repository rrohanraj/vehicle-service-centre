package com.vsc.service;

import java.util.List;

/** Interface: what every service must offer. */
public interface CrudOperations<T> {
    List<T> findAll();
    T findById(Long id);
    T create(T entity);
    T update(Long id, T entity);
    void delete(Long id);
}

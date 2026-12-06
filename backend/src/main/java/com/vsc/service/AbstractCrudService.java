package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.BaseEntity;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

/** Template method pattern: shared CRUD flow, subclasses override the hooks (polymorphism). */
@Transactional
public abstract class AbstractCrudService<T extends BaseEntity> implements CrudOperations<T> {
    protected final JpaRepository<T, Long> repository;
    private final String label;

    protected AbstractCrudService(JpaRepository<T, Long> repository, String label) {
        this.repository = repository;
        this.label = label;
    }

    @Override
    public List<T> findAll() { return repository.findAll(); }

    @Override
    public T findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(label + " " + id + " not found"));
    }

    @Override
    public T create(T entity) {
        entity.setId(null);
        validate(entity, null);
        return repository.save(entity);
    }

    @Override
    public T update(Long id, T entity) {
        T existing = findById(id);
        entity.setId(id);
        validate(entity, existing);
        return repository.save(entity);
    }

    @Override
    public void delete(Long id) {
        T existing = findById(id);
        beforeDelete(existing);
        repository.delete(existing);
    }

    /** Business rules. existing is null while creating. */
    protected abstract void validate(T entity, T existing);

    protected abstract void beforeDelete(T entity);

    protected void reject(boolean condition, String message) {
        if (condition) throw new BusinessRuleException(message);
    }

    /** -1 never matches a real row, so duplicate checks work for create and update. */
    protected Long idOrNone(T entity) { return entity.getId() == null ? -1L : entity.getId(); }
}

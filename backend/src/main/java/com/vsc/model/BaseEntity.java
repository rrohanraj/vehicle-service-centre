package com.vsc.model;

import jakarta.persistence.MappedSuperclass;

/** Abstraction + inheritance: common contract for all entities. It creates no table of its own. */
@MappedSuperclass
public abstract class BaseEntity {
    public abstract Long getId();
    public abstract void setId(Long id);
}

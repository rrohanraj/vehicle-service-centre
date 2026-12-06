package com.vsc.service;

import com.vsc.exception.*;
import com.vsc.model.*;
import com.vsc.repository.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TechnicianService extends AbstractCrudService<Technician> {
    private final TechnicianRepository repo;
    private final JobCardRepository jobCards;

    public TechnicianService(TechnicianRepository repo, JobCardRepository jobCards) {
        super(repo, "Technician");
        this.repo = repo;
        this.jobCards = jobCards;
    }

    @Override
    protected void validate(Technician t, Technician existing) {
        reject(repo.existsByTechnicianCodeIgnoreCaseAndTechnicianIdNot(t.getTechnicianCode(), idOrNone(t)),
                "Technician code already exists");
    }

    @Override
    protected void beforeDelete(Technician t) {
        reject(jobCards.existsByTechnicianTechnicianId(t.getId()), "Technician has job cards and cannot be deleted");
    }
}

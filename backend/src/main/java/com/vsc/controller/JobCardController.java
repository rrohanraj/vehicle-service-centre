package com.vsc.controller;

import com.vsc.model.*;
import com.vsc.service.*;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/job-cards")
public class JobCardController extends AbstractCrudController<JobCard> {
    private final JobCardService jobService;
    private final DashboardService dashboard;

    public JobCardController(JobCardService jobService, DashboardService dashboard) {
        super(jobService);
        this.jobService = jobService;
        this.dashboard = dashboard;
    }

    @PatchMapping("/{id}/status")
    public JobCard status(@PathVariable Long id, @RequestBody Map<String, JobStatus> body) {
        JobStatus target = body.get("jobStatus");
        if (target == null) throw new com.vsc.exception.BusinessRuleException("jobStatus is required");
        return jobService.changeStatus(id, target);
    }

    @GetMapping("/completed")
    public List<JobCard> completed() { return dashboard.completed(); }
}

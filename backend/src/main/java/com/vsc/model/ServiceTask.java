package com.vsc.model;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/** Immutable value object stored as structured notes inside job_card. */
public record ServiceTask(
        @NotBlank(message = "Task description is required")
        @Pattern(regexp = "[^|\\r\\n]+", message = "Task description cannot contain | or line breaks") String description,
        @NotNull(message = "Task cost is required")
        @DecimalMin(value = "0.00", message = "Task cost cannot be negative") BigDecimal cost,
        boolean done) {
}

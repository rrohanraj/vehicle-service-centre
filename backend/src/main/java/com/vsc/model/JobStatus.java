package com.vsc.model;

import java.util.Set;

/** Enum that owns its transition rules. */
public enum JobStatus {
    OPEN, IN_PROGRESS, ON_HOLD, COMPLETED, DELIVERED;

    public Set<JobStatus> nextStates() {
        return switch (this) {
            case OPEN -> Set.of(IN_PROGRESS, ON_HOLD);
            case IN_PROGRESS -> Set.of(ON_HOLD, COMPLETED);
            case ON_HOLD -> Set.of(IN_PROGRESS);
            case COMPLETED -> Set.of(DELIVERED);
            case DELIVERED -> Set.of();
        };
    }

    public boolean canMoveTo(JobStatus target) { return nextStates().contains(target); }

    public boolean isFinished() { return this == COMPLETED || this == DELIVERED; }
}

package com.rahatsetu.backend.relief.models;

public enum DisasterStatus {
    ACTIVE("Active"),
    MONITORING("Monitoring"),
    RESOLVED("Resolved");

    private final String displayName;

    DisasterStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
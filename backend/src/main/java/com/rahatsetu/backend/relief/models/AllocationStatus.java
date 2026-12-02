package com.rahatsetu.backend.relief.models;

public enum AllocationStatus {
    PENDING("Pending"),
    CONFIRMED("Confirmed"),
    DISPATCHED("Dispatched"),
    DELIVERED("Delivered"),
    CANCELLED("Cancelled");

    private final String displayName;

    AllocationStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
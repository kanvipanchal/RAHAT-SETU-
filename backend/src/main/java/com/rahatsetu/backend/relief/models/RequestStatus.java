package com.rahatsetu.backend.relief.models;

public enum RequestStatus {
    PENDING("Pending"),
    VERIFIED("Verified"),
    APPROVED("Approved"),
    ALLOCATED("Allocated"),
    DELIVERED("Delivered"),
    REJECTED("Rejected");

    private final String displayName;

    RequestStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
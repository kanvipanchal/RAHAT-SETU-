package com.rahatsetu.backend.relief.models;

public enum DeliveryStatus {
    ASSIGNED("Assigned"),
    IN_TRANSIT("In Transit"),
    ARRIVED("Arrived"),
    DELIVERED("Delivered"),
    FAILED("Failed");

    private final String displayName;

    DeliveryStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
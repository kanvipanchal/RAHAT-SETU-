package com.rahatsetu.backend.security.models;

public enum Role {
    ADMINMIN("Administrator"),
    COORDINATOR("Relief Coordinator"),
    INVENTORY("Inventory Manager"),
    VOLUNTEER("Volunteer"),
    USER("Request User");

    private final String displayName;

    Role(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }

    public static Role fromString(String role) {
        for (Role r : values()) {
            if (r.name().equalsIgnoreCase(role)) return r;
        }
        return USER;
    }
}
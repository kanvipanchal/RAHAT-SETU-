package com.rahatsetu.backend.relief.models;

public enum RequestCategory {
    FOOD("Food"),
    WATER("Water"),
    MEDICAL("Medical"),
    SHELTER("Shelter"),
    CLOTHING("Clothing"),
    OTHER("Other");

    private final String displayName;

    RequestCategory(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
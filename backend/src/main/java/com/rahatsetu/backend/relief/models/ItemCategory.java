package com.rahatsetu.backend.relief.models;

public enum ItemCategory {
    FOOD("Food"),
    WATER("Water"),
    MEDICAL("Medical"),
    SHELTER("Shelter"),
    CLOTHING("Clothing"),
    TOOLS("Tools"),
    OTHER("Other");

    private final String displayName;

    ItemCategory(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
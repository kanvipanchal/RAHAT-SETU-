package com.rahatsetu.backend.relief.models;

public enum Unit {
    KG("kg"),
    LITERS("liters"),
    UNITS("units"),
    BOXES("boxes"),
    PACKS("packs");

    private final String displayName;

    Unit(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
package com.rahatsetu.backend.relief.models;

public enum DisasterType {
    FLOOD("Flood"),
    EARTHQUAKE("Earthquake"),
    CYCLONE("Cyclone"),
    FIRE("Fire"),
    LANDSLIDE("Landslide"),
    OTHER("Other");

    private final String displayName;

    DisasterType(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
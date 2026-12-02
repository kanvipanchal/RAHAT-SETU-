package com.rahatsetu.backend.relief.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "inventory_items")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class InventoryItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(name = "name")
    private String name;

    @Column(name = "category")
    @Enumerated(EnumType.STRING)
    private ItemCategory category;

    @Column(name = "unit")
    @Enumerated(EnumType.STRING)
    private Unit unit = Unit.UNITS;

    @Column(name = "current_stock")
    private Integer currentStock = 0;

    @Column(name = "min_stock")
    private Integer minStock = 100;

    @Column(name = "max_stock")
    private Integer maxStock = 10000;

    @NotBlank
    @Column(name = "location")
    private String location;

    @Column(name = "expiry_date")
    private LocalDate expiryDate;

    @Column(name = "batch_number")
    private String batchNumber;

    @Column(name = "last_updated")
    @UpdateTimestamp
    private LocalDateTime lastUpdated;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public InventoryItem(String name, ItemCategory category, Integer currentStock, String location) {
        this.name = name;
        this.category = category;
        this.currentStock = currentStock;
        this.location = location;
    }

    public boolean isLowStock() {
        return currentStock <= minStock;
    }
}
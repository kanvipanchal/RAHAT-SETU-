
package com.rahatsetu.backend.relief.models;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "allocations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Allocation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "request_id")
    private ReliefRequest request;

    @ManyToOne
    @JoinColumn(name = "inventory_item_id")
    private InventoryItem inventoryItem;

    @Column(name = "allocated_quantity")
    private Integer allocatedQuantity;

    @Column(name = "allocated_by")
    private String allocatedBy;

    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private AllocationStatus status = AllocationStatus.PENDING;

    @Column(name = "notes", columnDefinition = "CLOB")
    private String notes;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Allocation(ReliefRequest request, InventoryItem inventoryItem, Integer allocatedQuantity, String allocatedBy) {
        this.request = request;
        this.inventoryItem = inventoryItem;
        this.allocatedQuantity = allocatedQuantity;
        this.allocatedBy = allocatedBy;
    }
}
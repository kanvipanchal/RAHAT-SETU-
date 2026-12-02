package com.rahatsetu.backend.relief.models;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "deliveries")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Delivery {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "allocation_id")
    private Allocation allocation;

    @ManyToOne
    @JoinColumn(name = "volunteer_id")
    private com.rahatsetu.backend.security.models.User volunteer;

    @Column(name = "vehicle_id")
    private String vehicleId;

    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private DeliveryStatus status = DeliveryStatus.ASSIGNED;

    @Column(name = "start_location")
    private String startLocation;

    @Column(name = "end_location")
    private String endLocation;

    @Column(name = "estimated_arrival")
    private LocalDateTime estimatedArrival;

    @Column(name = "actual_arrival")
    private LocalDateTime actualArrival;

    @Column(name = "proof_of_delivery", columnDefinition = "CLOB")
    private String proofOfDelivery;

    @Column(name = "notes", columnDefinition = "CLOB")
    private String notes;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Delivery(Allocation allocation, String startLocation, String endLocation, com.rahatsetu.backend.security.models.User volunteer) {
        this.allocation = allocation;
        this.startLocation = startLocation;
        this.endLocation = endLocation;
        this.volunteer = volunteer;
    }
}
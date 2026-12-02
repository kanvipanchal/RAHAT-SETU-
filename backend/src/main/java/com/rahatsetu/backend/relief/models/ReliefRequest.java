package com.rahatsetu.backend.relief.models;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "relief_requests")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ReliefRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "disaster_id")
    private Disaster disaster;

    @ManyToOne
    @JoinColumn(name = "requester_id")
    private com.rahatsetu.backend.security.models.User requester;

    @NotBlank
    @Column(name = "title")
    private String title;

    @Column(name = "description", columnDefinition = "CLOB")
    private String description;

    @Column(name = "category")
    @Enumerated(EnumType.STRING)
    private RequestCategory category;

    @Column(name = "priority")
    @Enumerated(EnumType.STRING)
    private RequestPriority priority = RequestPriority.MEDIUM;

    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private RequestStatus status = RequestStatus.PENDING;

    @NotBlank
    @Column(name = "location")
    private String location;

    @Column(name = "quantity")
    private Integer quantity;

    @Column(name = "verification_notes", columnDefinition = "CLOB")
    private String verificationNotes;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public ReliefRequest(String title, String location, RequestCategory category, Integer quantity, RequestPriority priority) {
        this.title = title;
        this.location = location;
        this.category = category;
        this.quantity = quantity;
        this.priority = priority;
    }
}
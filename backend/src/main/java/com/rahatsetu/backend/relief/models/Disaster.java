package com.rahatsetu.backend.relief.models;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "disasters")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Disaster {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "type")
    @Enumerated(EnumType.STRING)
    private DisasterType type;

    @Column(name = "severity")
    @Enumerated(EnumType.STRING)
    private Severity severity = Severity.MEDIUM;

    @Column(name = "location")
    private String location;

    @Column(name = "coordinates")
    private String coordinates;

    @Column(name = "description", columnDefinition = "CLOB")
    private String description;

    @Column(name = "affected_population")
    private Integer affectedPopulation;

    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private DisasterStatus status = DisasterStatus.ACTIVE;

    @Column(name = "start_date")
    private LocalDateTime startDate;

    @Column(name = "end_date")
    private LocalDateTime endDate;

    @CreationTimestamp
    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
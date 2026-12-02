package com.rahatsetu.backend.relief.repository;

import com.rahatsetu.backend.relief.models.Disaster;
import com.rahatsetu.backend.relief.models.DisasterStatus;
import com.rahatsetu.backend.relief.models.DisasterType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DisasterRepository extends JpaRepository<Disaster, Long> {
    Optional<Disaster> findById(Long id);
    List<Disaster> findByStatus(DisasterStatus status);
    List<Disaster> findByType(DisasterType type);
    List<Disaster> findByLocationContainingIgnoreCase(String location);
}
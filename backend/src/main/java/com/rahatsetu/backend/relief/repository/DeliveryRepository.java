package com.rahatsetu.backend.relief.repository;

import com.rahatsetu.backend.relief.models.Delivery;
import com.rahatsetu.backend.relief.models.DeliveryStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DeliveryRepository extends JpaRepository<Delivery, Long> {
    Optional<Delivery> findById(Long id);
    List<Delivery> findByVolunteerId(Long volunteerId);
    List<Delivery> findByStatus(DeliveryStatus status);
}
package com.rahatsetu.backend.relief.repository;

import com.rahatsetu.backend.relief.models.Allocation;
import com.rahatsetu.backend.relief.models.AllocationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AllocationRepository extends JpaRepository<Allocation, Long> {
    Optional<Allocation> findById(Long id);
    List<Allocation> findByRequestId(Long requestId);
    List<Allocation> findByInventoryItemId(Long inventoryItemId);
    List<Allocation> findByStatus(AllocationStatus status);
}
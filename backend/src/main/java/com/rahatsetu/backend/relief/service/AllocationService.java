package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.*;
import com.rahatsetu.backend.relief.repository.AllocationRepository;
import com.rahatsetu.backend.relief.repository.InventoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class AllocationService {
    private final AllocationRepository allocationRepository;
    private final InventoryRepository inventoryRepository;

    public AllocationService(AllocationRepository allocationRepository,
                             InventoryRepository inventoryRepository) {
        this.allocationRepository = allocationRepository;
        this.inventoryRepository = inventoryRepository;
    }

    public Allocation createAllocation(Allocation allocation) {
        // Update inventory stock
        if (allocation.getInventoryItem() != null && allocation.getAllocatedQuantity() != null) {
            inventoryRepository.findById(allocation.getInventoryItem().getId()).ifPresent(item -> {
                int newStock = item.getCurrentStock() - allocation.getAllocatedQuantity();
                item.setCurrentStock(Math.max(0, newStock));
            });
        }
        return allocationRepository.save(allocation);
    }

    public Optional<Allocation> getAllocationById(Long id) {
        return allocationRepository.findById(id);
    }

    public List<Allocation> getAllAllocations() {
        return allocationRepository.findAll();
    }

    public List<Allocation> getAllocationsByRequest(Long requestId) {
        return allocationRepository.findByRequestId(requestId);
    }

    public List<Allocation> getAllocationsByItem(Long itemId) {
        return allocationRepository.findByInventoryItemId(itemId);
    }

    public List<Allocation> getAllocationsByStatus(AllocationStatus status) {
        return allocationRepository.findByStatus(status);
    }

    public Allocation updateAllocationStatus(Long id, AllocationStatus newStatus, String notes) {
        return allocationRepository.findById(id)
            .map(allocation -> {
                allocation.setStatus(newStatus);
                allocation.setNotes(notes);
                return allocationRepository.save(allocation);
            })
            .orElseThrow(() -> new RuntimeException("Allocation not found with id: " + id));
    }

    public void deleteAllocation(Long id) {
        allocationRepository.deleteById(id);
    }
}
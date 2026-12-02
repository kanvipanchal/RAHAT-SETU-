package com.rahatsetu.backend.relief.controller;

import com.rahatsetu.backend.relief.models.Allocation;
import com.rahatsetu.backend.relief.models.AllocationStatus;
import com.rahatsetu.backend.relief.service.AllocationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/allocations")
public class AllocationController extends BaseController {

    private final AllocationService allocationService;

    public AllocationController(AllocationService allocationService) {
        this.allocationService = allocationService;
    }

    @PostMapping
    public ResponseEntity<Allocation> createAllocation(@RequestBody Allocation allocation) {
        Allocation createdAllocation = allocationService.createAllocation(allocation);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdAllocation);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Allocation> getAllocationById(@PathVariable Long id) {
        return allocationService.getAllocationById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<Allocation>> getAllAllocations() {
        List<Allocation> allocations = allocationService.getAllAllocations();
        return ResponseEntity.ok(allocations);
    }

    @GetMapping("/request/{requestId}")
    public ResponseEntity<List<Allocation>> getAllocationsByRequest(@PathVariable Long requestId) {
        List<Allocation> allocations = allocationService.getAllocationsByRequest(requestId);
        return ResponseEntity.ok(allocations);
    }

    @GetMapping("/item/{itemId}")
    public ResponseEntity<List<Allocation>> getAllocationsByItem(@PathVariable Long itemId) {
        List<Allocation> allocations = allocationService.getAllocationsByItem(itemId);
        return ResponseEntity.ok(allocations);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Allocation>> getAllocationsByStatus(@PathVariable AllocationStatus status) {
        List<Allocation> allocations = allocationService.getAllocationsByStatus(status);
        return ResponseEntity.ok(allocations);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Allocation> updateAllocationStatus(
            @PathVariable Long id,
            @RequestParam AllocationStatus newStatus,
            @RequestParam(required = false) String notes) {
        Allocation updatedAllocation = allocationService.updateAllocationStatus(id, newStatus, notes);
        return ResponseEntity.ok(updatedAllocation);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAllocation(@PathVariable Long id) {
        allocationService.deleteAllocation(id);
        return ResponseEntity.noContent().build();
    }
}
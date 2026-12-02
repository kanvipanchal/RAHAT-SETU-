package com.rahatsetu.backend.relief.controller;

import com.rahatsetu.backend.relief.models.ReliefRequest;
import com.rahatsetu.backend.relief.models.RequestStatus;
import com.rahatsetu.backend.relief.service.ReliefRequestService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/relief-requests")
public class ReliefRequestController extends BaseController {

    private final ReliefRequestService reliefRequestService;

    public ReliefRequestController(ReliefRequestService reliefRequestService) {
        this.reliefRequestService = reliefRequestService;
    }

    @PostMapping
    public ResponseEntity<ReliefRequest> createRequest(@RequestBody ReliefRequest request) {
        ReliefRequest createdRequest = reliefRequestService.createRequest(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdRequest);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReliefRequest> getRequestById(@PathVariable Long id) {
        return reliefRequestService.getRequestById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<ReliefRequest>> getAllRequests() {
        List<ReliefRequest> requests = reliefRequestService.getAllRequests();
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<ReliefRequest>> getRequestsByStatus(@PathVariable RequestStatus status) {
        List<ReliefRequest> requests = reliefRequestService.getRequestsByStatus(status);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/requester/{requesterId}")
    public ResponseEntity<List<ReliefRequest>> getRequestsByRequester(@PathVariable Long requesterId) {
        List<ReliefRequest> requests = reliefRequestService.getRequestsByRequester(requesterId);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/disaster/{disasterId}")
    public ResponseEntity<List<ReliefRequest>> getRequestsByDisaster(@PathVariable Long disasterId) {
        List<ReliefRequest> requests = reliefRequestService.getRequestsByDisaster(disasterId);
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ReliefRequest> updateRequestStatus(
            @PathVariable Long id,
            @RequestParam RequestStatus newStatus,
            @RequestParam(required = false) String notes) {
        ReliefRequest updatedRequest = reliefRequestService.updateRequestStatus(id, newStatus, notes);
        return ResponseEntity.ok(updatedRequest);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRequest(@PathVariable Long id) {
        reliefRequestService.deleteRequest(id);
        return ResponseEntity.noContent().build();
    }
}
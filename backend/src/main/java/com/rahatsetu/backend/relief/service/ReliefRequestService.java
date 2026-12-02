package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.*;
import com.rahatsetu.backend.relief.repository.ReliefRequestRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ReliefRequestService {
    private final ReliefRequestRepository reliefRequestRepository;

    public ReliefRequestService(ReliefRequestRepository reliefRequestRepository) {
        this.reliefRequestRepository = reliefRequestRepository;
    }

    public ReliefRequest createRequest(ReliefRequest request) {
        return reliefRequestRepository.save(request);
    }

    public Optional<ReliefRequest> getRequestById(Long id) {
        return reliefRequestRepository.findById(id);
    }

    public List<ReliefRequest> getAllRequests() {
        return reliefRequestRepository.findAll();
    }

    public List<ReliefRequest> getRequestsByStatus(RequestStatus status) {
        return reliefRequestRepository.findByStatus(status);
    }

    public List<ReliefRequest> getRequestsByRequester(Long requesterId) {
        return reliefRequestRepository.findByRequesterId(requesterId);
    }

    public List<ReliefRequest> getRequestsByDisaster(Long disasterId) {
        return reliefRequestRepository.findByDisasterId(disasterId);
    }

    public ReliefRequest updateRequestStatus(Long id, RequestStatus newStatus, String notes) {
        return reliefRequestRepository.findById(id)
            .map(request -> {
                request.setStatus(newStatus);
                request.setVerificationNotes(notes);
                return reliefRequestRepository.save(request);
            })
            .orElseThrow(() -> new RuntimeException("Relief request not found with id: " + id));
    }

    public void deleteRequest(Long id) {
        reliefRequestRepository.deleteById(id);
    }
}
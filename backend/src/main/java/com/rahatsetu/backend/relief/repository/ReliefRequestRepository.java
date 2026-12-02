package com.rahatsetu.backend.relief.repository;

import com.rahatsetu.backend.relief.models.ReliefRequest;
import com.rahatsetu.backend.relief.models.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReliefRequestRepository extends JpaRepository<ReliefRequest, Long> {
    Optional<ReliefRequest> findById(Long id);
    List<ReliefRequest> findByStatus(RequestStatus status);
    List<ReliefRequest> findByRequesterId(Long requesterId);
    List<ReliefRequest> findByDisasterId(Long disasterId);
}
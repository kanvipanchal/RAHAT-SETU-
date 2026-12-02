package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.*;
import com.rahatsetu.backend.relief.repository.DisasterRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DisasterService {
    private final DisasterRepository disasterRepository;

    public DisasterService(DisasterRepository disasterRepository) {
        this.disasterRepository = disasterRepository;
    }

    public Disaster createDisaster(Disaster disaster) {
        return disasterRepository.save(disaster);
    }

    public Optional<Disaster> getDisasterById(Long id) {
        return disasterRepository.findById(id);
    }

    public List<Disaster> getAllDisasters() {
        return disasterRepository.findAll();
    }

    public List<Disaster> getActiveDisasters() {
        return disasterRepository.findByStatus(DisasterStatus.ACTIVE);
    }

    public Disaster updateDisaster(Long id, Disaster updatedDisaster) {
        return disasterRepository.findById(id)
            .map(existing -> {
                existing.setName(updatedDisaster.getName());
                existing.setType(updatedDisaster.getType());
                existing.setSeverity(updatedDisaster.getSeverity());
                existing.setLocation(updatedDisaster.getLocation());
                existing.setDescription(updatedDisaster.getDescription());
                existing.setAffectedPopulation(updatedDisaster.getAffectedPopulation());
                existing.setStatus(updatedDisaster.getStatus());
                existing.setCoordinates(updatedDisaster.getCoordinates());
                existing.setStartDate(updatedDisaster.getStartDate());
                existing.setEndDate(updatedDisaster.getEndDate());
                return disasterRepository.save(existing);
            })
            .orElseThrow(() -> new RuntimeException("Disaster not found with id: " + id));
    }

    public void deleteDisaster(Long id) {
        disasterRepository.deleteById(id);
    }
}
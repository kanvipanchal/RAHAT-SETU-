package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.*;
import com.rahatsetu.backend.relief.repository.DeliveryRepository;
import com.rahatsetu.backend.relief.repository.AllocationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DeliveryService {
    private final DeliveryRepository deliveryRepository;
    private final AllocationRepository allocationRepository;

    public DeliveryService(DeliveryRepository deliveryRepository,
                           AllocationRepository allocationRepository) {
        this.deliveryRepository = deliveryRepository;
        this.allocationRepository = allocationRepository;
    }

    public Delivery createDelivery(Delivery delivery) {
        return deliveryRepository.save(delivery);
    }

    public Optional<Delivery> getDeliveryById(Long id) {
        return deliveryRepository.findById(id);
    }

    public List<Delivery> getAllDeliveries() {
        return deliveryRepository.findAll();
    }

    public List<Delivery> getDeliveriesByVolunteer(Long volunteerId) {
        return deliveryRepository.findByVolunteerId(volunteerId);
    }

    public List<Delivery> getDeliveriesByStatus(DeliveryStatus status) {
        return deliveryRepository.findByStatus(status);
    }

    public Delivery updateDeliveryStatus(Long id, DeliveryStatus newStatus, String proofOfDelivery, String notes) {
        return deliveryRepository.findById(id)
            .map(delivery -> {
                delivery.setStatus(newStatus);
                if (newStatus == DeliveryStatus.DELIVERED) {
                    delivery.setActualArrival(LocalDateTime.now());
                }
                delivery.setProofOfDelivery(proofOfDelivery);
                delivery.setNotes(notes);
                Delivery savedDelivery = deliveryRepository.save(delivery);

                // Update allocation status to DELIVERED
                if (delivery.getAllocation() != null) {
                    allocationRepository.findById(delivery.getAllocation().getId()).ifPresent(allocation -> {
                        allocation.setStatus(AllocationStatus.DELIVERED);
                    });
                }

                return savedDelivery;
            })
            .orElseThrow(() -> new RuntimeException("Delivery not found with id: " + id));
    }

    public void deleteDelivery(Long id) {
        deliveryRepository.deleteById(id);
    }
}
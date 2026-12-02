package com.rahatsetu.backend.relief.repository;

import com.rahatsetu.backend.relief.models.InventoryItem;
import com.rahatsetu.backend.relief.models.ItemCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InventoryRepository extends JpaRepository<InventoryItem, Long> {
    Optional<InventoryItem> findById(Long id);
    List<InventoryItem> findByCategory(ItemCategory category);
    List<InventoryItem> findByLocation(String location);
    List<InventoryItem> findByCurrentStockLessThanEqual(Integer threshold);
}
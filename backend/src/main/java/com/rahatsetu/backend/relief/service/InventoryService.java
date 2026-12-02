package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.InventoryItem;
import com.rahatsetu.backend.relief.models.ItemCategory;
import com.rahatsetu.backend.relief.repository.InventoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class InventoryService {
    private final InventoryRepository inventoryRepository;

    public InventoryService(InventoryRepository inventoryRepository) {
        this.inventoryRepository = inventoryRepository;
    }

    public InventoryItem createItem(InventoryItem item) {
        return inventoryRepository.save(item);
    }

    public Optional<InventoryItem> getItemById(Long id) {
        return inventoryRepository.findById(id);
    }

    public List<InventoryItem> getAllItems() {
        return inventoryRepository.findAll();
    }

    public List<InventoryItem> getItemsByCategory(ItemCategory category) {
        return inventoryRepository.findByCategory(category);
    }

    public List<InventoryItem> getItemsByLocation(String location) {
        return inventoryRepository.findByLocation(location);
    }

    public List<InventoryItem> getLowStockItems() {
        return inventoryRepository.findByCurrentStockLessThanEqual(100);
    }

    public InventoryItem updateItem(Long id, InventoryItem updatedItem) {
        return inventoryRepository.findById(id)
            .map(existing -> {
                existing.setName(updatedItem.getName());
                existing.setCategory(updatedItem.getCategory());
                existing.setUnit(updatedItem.getUnit());
                existing.setCurrentStock(updatedItem.getCurrentStock());
                existing.setMinStock(updatedItem.getMinStock());
                existing.setMaxStock(updatedItem.getMaxStock());
                existing.setLocation(updatedItem.getLocation());
                existing.setExpiryDate(updatedItem.getExpiryDate());
                existing.setBatchNumber(updatedItem.getBatchNumber());
                return inventoryRepository.save(existing);
            })
            .orElseThrow(() -> new RuntimeException("Inventory item not found with id: " + id));
    }

    public void deleteItem(Long id) {
        inventoryRepository.deleteById(id);
    }
}
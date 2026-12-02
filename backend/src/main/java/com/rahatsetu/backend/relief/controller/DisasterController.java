package com.rahatsetu.backend.relief.controller;

import com.rahatsetu.backend.relief.models.Disaster;
import com.rahatsetu.backend.relief.models.DisasterStatus;
import com.rahatsetu.backend.relief.service.DisasterService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/disasters")
public class DisasterController extends BaseController {

    private final DisasterService disasterService;

    public DisasterController(DisasterService disasterService) {
        this.disasterService = disasterService;
    }

    @PostMapping
    public ResponseEntity<Disaster> createDisaster(@RequestBody Disaster disaster) {
        Disaster createdDisaster = disasterService.createDisaster(disaster);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdDisaster);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Disaster> getDisasterById(@PathVariable Long id) {
        return disasterService.getDisasterById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<Disaster>> getAllDisasters() {
        List<Disaster> disasters = disasterService.getAllDisasters();
        return ResponseEntity.ok(disasters);
    }

    @GetMapping("/active")
    public ResponseEntity<List<Disaster>> getActiveDisasters() {
        List<Disaster> disasters = disasterService.getActiveDisasters();
        return ResponseEntity.ok(disasters);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Disaster> updateDisaster(
            @PathVariable Long id,
            @RequestBody Disaster disaster) {
        Disaster updatedDisaster = disasterService.updateDisaster(id, disaster);
        return ResponseEntity.ok(updatedDisaster);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDisaster(@PathVariable Long id) {
        disasterService.deleteDisaster(id);
        return ResponseEntity.noContent().build();
    }
}
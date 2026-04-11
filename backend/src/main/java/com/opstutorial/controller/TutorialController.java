package com.opstutorial.controller;

import com.opstutorial.entity.Tutorial;
import com.opstutorial.service.TutorialService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/tutorials")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TutorialController {
    private final TutorialService service;

    @GetMapping
    public ResponseEntity<List<Tutorial>> list(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        if (category != null) return ResponseEntity.ok(service.getByCategory(category));
        if (search != null) return ResponseEntity.ok(service.search(search));
        return ResponseEntity.ok(service.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tutorial> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @PostMapping
    public ResponseEntity<Tutorial> create(@RequestBody Tutorial t) {
        return ResponseEntity.ok(service.save(t));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
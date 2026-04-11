package com.opstutorial.controller;

import com.opstutorial.entity.Tutorial;
import com.opstutorial.service.TutorialService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TutorialController {
    private final TutorialService tutorialService;
    
    @GetMapping("/tutorials")
    public ResponseEntity<List<Tutorial>> list(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        if (category != null && !category.isEmpty()) {
            return ResponseEntity.ok(tutorialService.getByCategory(category));
        }
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(tutorialService.search(search));
        }
        return ResponseEntity.ok(tutorialService.getAll());
    }

    @GetMapping("/tutorials/{id}")
    public ResponseEntity<Tutorial> get(@PathVariable Long id) {
        return ResponseEntity.ok(tutorialService.getById(id));
    }

    @GetMapping("/categories")
    public ResponseEntity<List<Map<String, Object>>> getCategories() {
        return ResponseEntity.ok(tutorialService.getCategoryStats());
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(tutorialService.getStats());
    }
}
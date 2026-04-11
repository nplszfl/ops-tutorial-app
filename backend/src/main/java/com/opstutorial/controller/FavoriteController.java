package com.opstutorial.controller;

import com.opstutorial.entity.Favorite;
import com.opstutorial.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/favorites")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FavoriteController {
    private final FavoriteService service;

    @GetMapping
    public ResponseEntity<List<Favorite>> list(@RequestHeader("X-Session-Id") String sessionId) {
        return ResponseEntity.ok(service.getBySession(sessionId));
    }

    @PostMapping
    public ResponseEntity<Favorite> add(@RequestHeader("X-Session-Id") String sessionId, @RequestBody Map<String, Long> body) {
        return ResponseEntity.ok(service.add(sessionId, body.get("tutorialId")));
    }

    @DeleteMapping("/{tutorialId}")
    public ResponseEntity<Void> remove(@RequestHeader("X-Session-Id") String sessionId, @PathVariable Long tutorialId) {
        service.remove(sessionId, tutorialId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/check/{tutorialId}")
    public ResponseEntity<Map<String, Boolean>> check(@RequestHeader("X-Session-Id") String sessionId, @PathVariable Long tutorialId) {
        return ResponseEntity.ok(Map.of("favorited", service.isFavorited(sessionId, tutorialId)));
    }
}
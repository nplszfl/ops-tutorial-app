package com.opstutorial.controller;

import com.opstutorial.entity.Comment;
import com.opstutorial.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/comments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CommentController {
    private final CommentService service;
    
    @GetMapping("/tutorial/{tutorialId}")
    public ResponseEntity<List<Comment>> getByTutorial(@PathVariable Long tutorialId) {
        return ResponseEntity.ok(service.getByTutorial(tutorialId));
    }
    
    @PostMapping
    public ResponseEntity<Comment> add(
            @RequestHeader("X-Session-Id") String sessionId,
            @RequestBody Comment comment) {
        comment.setSessionId(sessionId);
        return ResponseEntity.ok(service.add(comment));
    }
    
    @GetMapping("/stats/{tutorialId}")
    public ResponseEntity<Map<String, Object>> getStats(@PathVariable Long tutorialId) {
        return ResponseEntity.ok(service.getStats(tutorialId));
    }
}
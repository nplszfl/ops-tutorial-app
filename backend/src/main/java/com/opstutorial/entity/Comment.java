package com.opstutorial.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "comments")
public class Comment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long tutorialId;
    
    @Column(nullable = false)
    private String sessionId;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;
    
    private Integer rating; // 1-5星
    
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
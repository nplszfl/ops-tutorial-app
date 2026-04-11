package com.opstutorial.service;

import com.opstutorial.entity.Comment;
import com.opstutorial.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CommentService {
    private final CommentRepository repository;
    
    public List<Comment> getByTutorial(Long tutorialId) {
        return repository.findByTutorialIdOrderByCreatedAtDesc(tutorialId);
    }
    
    public Comment add(Comment comment) {
        // 检查是否已评论
        repository.findByTutorialIdAndSessionId(comment.getTutorialId(), comment.getSessionId())
            .ifPresent(c -> {
                comment.setId(c.getId());
                comment.setCreatedAt(c.getCreatedAt());
            });
        return repository.save(comment);
    }
    
    public Map<String, Object> getStats(Long tutorialId) {
        Double avg = repository.getAverageRatingByTutorialId(tutorialId);
        Long count = repository.countByTutorialId(tutorialId);
        return Map.of(
            "averageRating", avg != null ? Math.round(avg * 10) / 10.0 : 0,
            "totalComments", count != null ? count : 0
        );
    }
}
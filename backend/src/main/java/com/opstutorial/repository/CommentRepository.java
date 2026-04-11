package com.opstutorial.repository;

import com.opstutorial.entity.Comment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByTutorialIdOrderByCreatedAtDesc(Long tutorialId);
    Optional<Comment> findByTutorialIdAndSessionId(Long tutorialId, String sessionId);
    
    @Query("SELECT AVG(c.rating) FROM Comment c WHERE c.tutorialId = :tutorialId AND c.rating IS NOT NULL")
    Double getAverageRatingByTutorialId(Long tutorialId);
    
    @Query("SELECT COUNT(c) FROM Comment c WHERE c.tutorialId = :tutorialId")
    Long countByTutorialId(Long tutorialId);
}
package com.opstutorial.repository;

import com.opstutorial.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findBySessionId(String sessionId);
    Optional<Favorite> findBySessionIdAndTutorialId(String sessionId, Long tutorialId);
    void deleteBySessionIdAndTutorialId(String sessionId, Long tutorialId);
}
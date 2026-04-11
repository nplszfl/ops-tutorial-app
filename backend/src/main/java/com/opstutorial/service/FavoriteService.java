package com.opstutorial.service;

import com.opstutorial.entity.Favorite;
import com.opstutorial.repository.FavoriteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteService {
    private final FavoriteRepository repository;

    public List<Favorite> getBySession(String sessionId) { return repository.findBySessionId(sessionId); }
    
    public Favorite add(String sessionId, Long tutorialId) {
        if (repository.findBySessionIdAndTutorialId(sessionId, tutorialId).isPresent()) {
            return repository.findBySessionIdAndTutorialId(sessionId, tutorialId).get();
        }
        Favorite f = new Favorite();
        f.setSessionId(sessionId);
        f.setTutorialId(tutorialId);
        return repository.save(f);
    }
    
    public void remove(String sessionId, Long tutorialId) {
        repository.deleteBySessionIdAndTutorialId(sessionId, tutorialId);
    }
    
    public boolean isFavorited(String sessionId, Long tutorialId) {
        return repository.findBySessionIdAndTutorialId(sessionId, tutorialId).isPresent();
    }
}
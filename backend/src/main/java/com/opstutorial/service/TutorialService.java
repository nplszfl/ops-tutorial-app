package com.opstutorial.service;

import com.opstutorial.entity.Tutorial;
import com.opstutorial.repository.TutorialRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TutorialService {
    private final TutorialRepository repository;

    public List<Tutorial> getAll() { return repository.findAll(); }
    public List<Tutorial> getByCategory(String category) { return repository.findByCategory(category); }
    public Tutorial getById(Long id) { return repository.findById(id).orElseThrow(); }
    public List<Tutorial> search(String keyword) { return repository.findByTitleContainingOrDescriptionContaining(keyword, keyword); }
    public Tutorial save(Tutorial t) { return repository.save(t); }
    public void delete(Long id) { repository.deleteById(id); }
}
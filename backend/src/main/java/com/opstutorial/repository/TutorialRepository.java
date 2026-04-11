package com.opstutorial.repository;

import com.opstutorial.entity.Tutorial;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TutorialRepository extends JpaRepository<Tutorial, Long> {
    List<Tutorial> findByCategory(String category);
    List<Tutorial> findByTitleContainingOrDescriptionContaining(String title, String desc);
}
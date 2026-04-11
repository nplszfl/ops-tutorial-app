package com.opstutorial.service;

import com.opstutorial.entity.Tutorial;
import com.opstutorial.repository.TutorialRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TutorialService {
    private final TutorialRepository repository;

    public List<Tutorial> getAll() { return repository.findAll(); }
    
    public List<Tutorial> getByCategory(String category) { 
        return repository.findByCategory(category); 
    }
    
    public Tutorial getById(Long id) { 
        return repository.findById(id).orElseThrow(() -> new RuntimeException("教程不存在: " + id)); 
    }
    
    public List<Tutorial> search(String keyword) { 
        return repository.findByTitleContainingOrDescriptionContaining(keyword, keyword); 
    }
    
    public List<Map<String, Object>> getCategoryStats() {
        List<Tutorial> all = repository.findAll();
        Map<String, Long> counts = all.stream()
            .collect(Collectors.groupingBy(Tutorial::getCategory, Collectors.counting()));
        
        List<Map<String, Object>> categories = List.of(
            Map.of("id", "docker", "name", "Docker", "icon", "🐳", "count", counts.getOrDefault("docker", 0L)),
            Map.of("id", "kubernetes", "name", "Kubernetes", "icon", "☸️", "count", counts.getOrDefault("kubernetes", 0L)),
            Map.of("id", "monitoring", "name", "监控系统", "icon", "📊", "count", counts.getOrDefault("monitoring", 0L)),
            Map.of("id", "webserver", "name", "Web服务器", "icon", "🌐", "count", counts.getOrDefault("webserver", 0L)),
            Map.of("id", "database", "name", "数据库", "icon", "🗄️", "count", counts.getOrDefault("database", 0L)),
            Map.of("id", "cicd", "name", "CI/CD", "icon", "🔄", "count", counts.getOrDefault("cicd", 0L)),
            Map.of("id", "mq", "name", "消息队列", "icon", "📨", "count", counts.getOrDefault("mq", 0L)),
            Map.of("id", "security", "name", "安全工具", "icon", "🔒", "count", counts.getOrDefault("security", 0L))
        );
        
        return categories.stream()
            .filter(c -> ((Number)c.get("count")).longValue() > 0)
            .collect(Collectors.toList());
    }
    
    public Map<String, Object> getStats() {
        List<Tutorial> all = repository.findAll();
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", all.size());
        stats.put("categories", getCategoryStats());
        
        long easy = all.stream().filter(t -> t.getDifficulty() == Tutorial.Difficulty.easy).count();
        long medium = all.stream().filter(t -> t.getDifficulty() == Tutorial.Difficulty.medium).count();
        long hard = all.stream().filter(t -> t.getDifficulty() == Tutorial.Difficulty.hard).count();
        
        Map<String, Long> difficulty = new LinkedHashMap<>();
        difficulty.put("easy", easy);
        difficulty.put("medium", medium);
        difficulty.put("hard", hard);
        stats.put("difficulty", difficulty);
        
        return stats;
    }
}
package com.opstutorial.dto;

import com.opstutorial.entity.Tutorial;
import lombok.Data;
import java.util.List;

@Data
public class TutorialRequest {
    private String title;
    private String description;
    private String category;
    private Tutorial.Difficulty difficulty;
    private String estimatedTime;
    private List<TutorialStepDto> steps;
    private String tags;
    
    @Data
    public static class TutorialStepDto {
        private Integer step;
        private String title;
        private String content;
        private String code;
        private String codeLanguage;
    }
}
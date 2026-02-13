package com.bicoapp.mapper;

import com.bicoapp.dto.ApplicationDTO;
import com.bicoapp.entity.Application;
import org.springframework.stereotype.Component;

/**
 * Application Mapper - SRP Compliance
 * Single responsibility: Convert Application entity to DTO
 */
@Component
public class ApplicationMapper {
    
    public ApplicationDTO toDTO(Application application) {
        return ApplicationDTO.builder()
                .id(application.getId())
                .jobId(application.getJob().getId())
                .jobTitle(application.getJob().getTitle())
                .status(application.getStatus())
                .message(application.getMessage())
                .ownerNote(application.getOwnerNote())
                .applicantId(application.getApplicant().getId())
                .applicantName(application.getApplicant().getFullName())
                .applicantPhone(application.getApplicant().getPhone())
                .applicantRating(application.getApplicant().getRating())
                .applicantLocation(application.getApplicant().getLocation())
                .createdAt(application.getCreatedAt())
                .build();
    }
}

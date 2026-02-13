package com.bicoapp.mapper;

import com.bicoapp.dto.JobDTO;
import com.bicoapp.entity.Job;
import com.bicoapp.repository.ApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/**
 * Job Mapper - SRP Compliance
 * Single responsibility: Convert Job entity to DTO
 */
@Component
@RequiredArgsConstructor
public class JobMapper {
    
    private final ApplicationRepository applicationRepository;
    
    public JobDTO toDTO(Job job) {
        int applicationCount = (int) applicationRepository.countByJob(job);
        int acceptedCount = (int) applicationRepository.countByJobAndStatus(
                job, com.bicoapp.entity.ApplicationStatus.ACCEPTED);
        
        return JobDTO.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .location(job.getLocation())
                .dailyWage(job.getDailyWage())
                .startDate(job.getStartDate())
                .endDate(job.getEndDate())
                .workerCount(job.getWorkerCount())
                .status(job.getStatus())
                .includesMeal(job.getIncludesMeal())
                .includesAccommodation(job.getIncludesAccommodation())
                .includesTransport(job.getIncludesTransport())
                .ownerId(job.getOwner().getId())
                .ownerName(job.getOwner().getFullName())
                .ownerRating(job.getOwner().getRating())
                .applicationCount(applicationCount)
                .acceptedCount(acceptedCount)
                .createdAt(job.getCreatedAt())
                .build();
    }
}

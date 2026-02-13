package com.bicoapp.dto;

import com.bicoapp.entity.ApplicationStatus;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationDTO {
    
    private Long id;
    
    @JsonProperty("job_id")
    private Long jobId;
    
    @JsonProperty("job_title")
    private String jobTitle;
    
    private ApplicationStatus status;
    private String message;
    
    @JsonProperty("owner_note")
    private String ownerNote;
    
    @JsonProperty("applicant_id")
    private Long applicantId;
    
    @JsonProperty("applicant_name")
    private String applicantName;
    
    @JsonProperty("applicant_phone")
    private String applicantPhone;
    
    @JsonProperty("applicant_rating")
    private Double applicantRating;
    
    @JsonProperty("applicant_location")
    private String applicantLocation;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
}


package com.bicoapp.dto;

import com.bicoapp.entity.JobStatus;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobDTO {
    
    private Long id;
    private String title;
    private String description;
    private String location;
    
    @JsonProperty("daily_wage")
    private BigDecimal dailyWage;
    
    @JsonProperty("start_date")
    private LocalDate startDate;
    
    @JsonProperty("end_date")
    private LocalDate endDate;
    
    @JsonProperty("worker_count")
    private Integer workerCount;
    
    private JobStatus status;
    
    @JsonProperty("includes_meal")
    private Boolean includesMeal;
    
    @JsonProperty("includes_accommodation")
    private Boolean includesAccommodation;
    
    @JsonProperty("includes_transport")
    private Boolean includesTransport;
    
    @JsonProperty("owner_id")
    private Long ownerId;
    
    @JsonProperty("owner_name")
    private String ownerName;
    
    @JsonProperty("owner_rating")
    private Double ownerRating;
    
    @JsonProperty("application_count")
    private Integer applicationCount;
    
    @JsonProperty("accepted_count")
    private Integer acceptedCount;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
}

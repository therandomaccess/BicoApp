package com.bicoapp.dto;

import com.bicoapp.entity.Role;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    
    private Long id;
    
    @JsonProperty("full_name")
    private String fullName;
    
    private String email;
    private String phone;
    private Role role;
    private String location;
    private String bio;
    private Double rating;
    
    @JsonProperty("rating_count")
    private Integer ratingCount;
    
    private Boolean active;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}

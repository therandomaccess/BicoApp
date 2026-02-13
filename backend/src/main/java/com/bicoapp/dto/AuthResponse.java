package com.bicoapp.dto;

import com.bicoapp.entity.Role;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    
    private String token;
    
    @JsonProperty("token_type")
    @Builder.Default
    private String tokenType = "Bearer";
    
    @JsonProperty("user_id")
    private Long userId;
    
    @JsonProperty("full_name")
    private String fullName;
    
    private String email;
    private Role role;
    private String message;
}

package com.bicoapp.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChangePasswordRequest {
    
    @NotBlank(message = "Mevcut şifre zorunludur")
    @JsonProperty("current_password")
    private String currentPassword;
    
    @NotBlank(message = "Yeni şifre zorunludur")
    @Size(min = 6, message = "Yeni şifre en az 6 karakter olmalıdır")
    @JsonProperty("new_password")
    private String newPassword;
}

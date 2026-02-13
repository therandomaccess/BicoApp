package com.bicoapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileRequest {
    
    @NotBlank(message = "Ad soyad zorunludur")
    @Size(min = 2, max = 100, message = "Ad soyad 2-100 karakter olmalıdır")
    private String fullName;
    
    @NotBlank(message = "Telefon zorunludur")
    @Pattern(regexp = "^05\\d{9}$", message = "Geçerli bir telefon numarası giriniz (05XXXXXXXXX)")
    private String phone;
    
    private String location;
    
    @Size(max = 500, message = "Biyografi en fazla 500 karakter olabilir")
    private String bio;
}

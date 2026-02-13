package com.bicoapp.dto;

import com.bicoapp.entity.Role;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.*;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {
    
    @NotBlank(message = "Ad soyad zorunludur")
    @Size(min = 2, max = 100, message = "Ad soyad 2-100 karakter olmalıdır")
    @JsonProperty("full_name")
    private String fullName;
    
    @NotBlank(message = "Email zorunludur")
    @Email(message = "Geçerli bir email adresi giriniz")
    private String email;
    
    @NotBlank(message = "Telefon zorunludur")
    @Pattern(regexp = "^05\\d{9}$", message = "Geçerli bir telefon numarası giriniz (05XXXXXXXXX)")
    private String phone;
    
    @NotBlank(message = "Şifre zorunludur")
    @Size(min = 6, message = "Şifre en az 6 karakter olmalıdır")
    private String password;
    
    @NotNull(message = "Rol seçimi zorunludur")
    private Role role;
    
    private String location;
}

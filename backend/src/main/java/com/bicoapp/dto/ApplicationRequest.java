package com.bicoapp.dto;

import jakarta.validation.constraints.Size;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationRequest {
    
    @Size(max = 500, message = "Mesaj en fazla 500 karakter olabilir")
    private String message;
}

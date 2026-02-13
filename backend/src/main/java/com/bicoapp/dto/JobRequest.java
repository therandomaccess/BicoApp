package com.bicoapp.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobRequest {
    
    @NotBlank(message = "İlan başlığı zorunludur")
    @Size(min = 10, max = 200, message = "Başlık 10-200 karakter olmalıdır")
    private String title;
    
    @NotBlank(message = "İlan açıklaması zorunludur")
    @Size(min = 20, max = 2000, message = "Açıklama 20-2000 karakter olmalıdır")
    private String description;
    
    @NotBlank(message = "Konum zorunludur")
    private String location;
    
    @NotNull(message = "Günlük ücret zorunludur")
    @DecimalMin(value = "100.0", message = "Minimum günlük ücret 100 TL olmalıdır")
    @JsonProperty("daily_wage")
    private BigDecimal dailyWage;
    
    @NotNull(message = "Başlangıç tarihi zorunludur")
    @FutureOrPresent(message = "Başlangıç tarihi geçmişte olamaz")
    @JsonProperty("start_date")
    private LocalDate startDate;
    
    @Future(message = "Bitiş tarihi gelecekte olmalıdır")
    @JsonProperty("end_date")
    private LocalDate endDate;
    
    @NotNull
    @Min(value = 1, message = "En az 1 işçi gereklidir")
    @JsonProperty("worker_count")
    @Builder.Default
    private Integer workerCount = 1;
    
    @JsonProperty("includes_meal")
    @Builder.Default
    private Boolean includesMeal = false;
    
    @JsonProperty("includes_accommodation")
    @Builder.Default
    private Boolean includesAccommodation = false;
    
    @JsonProperty("includes_transport")
    @Builder.Default
    private Boolean includesTransport = false;
}


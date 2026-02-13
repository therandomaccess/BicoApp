package com.bicoapp.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "jobs")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "İlan başlığı zorunludur")
    @Size(min = 10, max = 200)
    @Column(nullable = false)
    private String title;

    @NotBlank(message = "İlan açıklaması zorunludur")
    @Size(min = 20, max = 2000)
    @Column(nullable = false, length = 2000)
    private String description;

    // İlanı açan müstahsil
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    // Konum (İlçe/Köy/Mahalle)
    @NotBlank(message = "Konum zorunludur")
    @Column(nullable = false, length = 200)
    private String location;

    // Günlük ücret (TL)
    @NotNull(message = "Günlük ücret zorunludur")
    @DecimalMin(value = "100.0", message = "Minimum günlük ücret 100 TL olmalıdır")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal dailyWage;

    // İş başlangıç tarihi
    @NotNull(message = "Başlangıç tarihi zorunludur")
    @FutureOrPresent(message = "Başlangıç tarihi geçmişte olamaz")
    @Column(nullable = false)
    private LocalDate startDate;

    // İş bitiş tarihi (opsiyonel)
    @Future(message = "Bitiş tarihi gelecekte olmalıdır")
    private LocalDate endDate;

    // Aranan işçi sayısı
    @NotNull
    @Min(value = 1, message = "En az 1 işçi gereklidir")
    @Column(nullable = false)
    @Builder.Default
    private Integer workerCount = 1;

    // İlan durumu
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private JobStatus status = JobStatus.OPEN;

    // Yemek dahil mi?
    @Column(nullable = false)
    @Builder.Default
    private Boolean includesMeal = false;

    // Kalacak yer var mı?
    @Column(nullable = false)
    @Builder.Default
    private Boolean includesAccommodation = false;

    // Ulaşım sağlanıyor mu?
    @Column(nullable = false)
    @Builder.Default
    private Boolean includesTransport = false;

    // Başvurular
    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Application> applications = new ArrayList<>();

    @Column(updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = JobStatus.OPEN;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}

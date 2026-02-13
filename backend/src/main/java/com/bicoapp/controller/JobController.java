package com.bicoapp.controller;

import com.bicoapp.dto.*;
import com.bicoapp.entity.JobStatus;
import com.bicoapp.entity.User;
import com.bicoapp.service.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    // Açık ilanları listele (Herkes erişebilir)
    @GetMapping
    public ResponseEntity<ApiResponse<Page<JobDTO>>> getOpenJobs(
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<JobDTO> jobs = jobService.getOpenJobs(pageable);
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    // İlan ara (Herkes erişebilir)
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Page<JobDTO>>> searchJobs(
            @RequestParam(required = false) String location,
            @RequestParam(required = false) BigDecimal minWage,
            @RequestParam(required = false) BigDecimal maxWage,
            @RequestParam(required = false) LocalDate startDate,
            @PageableDefault(size = 10) Pageable pageable) {
        Page<JobDTO> jobs = jobService.searchJobs(location, minWage, maxWage, startDate, pageable);
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    // İlan detayı (Herkes erişebilir)
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<JobDTO>> getJob(@PathVariable Long id) {
        JobDTO job = jobService.getJobById(id);
        return ResponseEntity.ok(ApiResponse.success(job));
    }

    // Yeni ilan oluştur (Sadece müstahsil)
    @PostMapping
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<JobDTO>> createJob(
            @Valid @RequestBody JobRequest request,
            @AuthenticationPrincipal User user) {
        JobDTO job = jobService.createJob(request, user);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("İlan başarıyla oluşturuldu", job));
    }

    // Kendi ilanlarımı listele (Sadece müstahsil)
    @GetMapping("/my")
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<Page<JobDTO>>> getMyJobs(
            @AuthenticationPrincipal User user,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<JobDTO> jobs = jobService.getMyJobs(user, pageable);
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    // İlan durumunu güncelle (Sadece ilan sahibi)
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<JobDTO>> updateJobStatus(
            @PathVariable Long id,
            @RequestParam JobStatus status,
            @AuthenticationPrincipal User user) {
        JobDTO job = jobService.updateJobStatus(id, status, user);
        return ResponseEntity.ok(ApiResponse.success("İlan durumu güncellendi", job));
    }

    // İlanı sil (Sadece ilan sahibi)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<Void>> deleteJob(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        jobService.deleteJob(id, user);
        return ResponseEntity.ok(ApiResponse.success("İlan silindi", null));
    }
}

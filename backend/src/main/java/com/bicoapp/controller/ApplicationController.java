package com.bicoapp.controller;

import com.bicoapp.dto.*;
import com.bicoapp.entity.ApplicationStatus;
import com.bicoapp.entity.User;
import com.bicoapp.service.ApplicationService;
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

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    // İlana başvur (Sadece işçi)
    @PostMapping("/job/{jobId}")
    @PreAuthorize("hasRole('ISCI')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> applyToJob(
            @PathVariable Long jobId,
            @Valid @RequestBody(required = false) ApplicationRequest request,
            @AuthenticationPrincipal User user) {
        ApplicationRequest finalRequest = (request == null) ? new ApplicationRequest() : request;
        ApplicationDTO application = applicationService.applyToJob(jobId, finalRequest, user);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Başvuru başarıyla yapıldı", application));
    }

    // Bir ilanın başvurularını görüntüle (Sadece ilan sahibi)
    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<List<ApplicationDTO>>> getJobApplications(
            @PathVariable Long jobId,
            @AuthenticationPrincipal User user) {
        List<ApplicationDTO> applications = applicationService.getJobApplications(jobId, user);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }

    // Kendi başvurularımı listele (Sadece işçi)
    @GetMapping("/my")
    @PreAuthorize("hasRole('ISCI')")
    public ResponseEntity<ApiResponse<Page<ApplicationDTO>>> getMyApplications(
            @AuthenticationPrincipal User user,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<ApplicationDTO> applications = applicationService.getMyApplications(user, pageable);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }

    // Başvuru durumunu güncelle (Sadece ilan sahibi - onayla/reddet)
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('MUSTAHSIL')")
    public ResponseEntity<ApiResponse<ApplicationDTO>> updateApplicationStatus(
            @PathVariable Long id,
            @RequestParam ApplicationStatus status,
            @RequestParam(required = false) String note,
            @AuthenticationPrincipal User user) {
        ApplicationDTO application = applicationService.updateApplicationStatus(id, status, note, user);
        String message = status == ApplicationStatus.ACCEPTED ? "Başvuru onaylandı" : "Başvuru durumu güncellendi";
        return ResponseEntity.ok(ApiResponse.success(message, application));
    }

    // Başvuruyu geri çek (Sadece başvuran işçi)
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ISCI')")
    public ResponseEntity<ApiResponse<Void>> withdrawApplication(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        applicationService.withdrawApplication(id, user);
        return ResponseEntity.ok(ApiResponse.success("Başvuru geri çekildi", null));
    }
}

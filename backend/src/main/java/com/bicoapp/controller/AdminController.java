package com.bicoapp.controller;

import com.bicoapp.dto.ApiResponse;
import com.bicoapp.dto.UserDTO;
import com.bicoapp.service.AdminService;
import com.bicoapp.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final JobService jobService;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStats() {
        return ResponseEntity.ok(ApiResponse.success(adminService.getSystemStats()));
    }

    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getAllUsers() {
        List<UserDTO> users = adminService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<ApiResponse<UserDTO>> toggleUserStatus(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> statusUpdate) {
        Boolean isActive = statusUpdate.get("active");
        UserDTO user = adminService.toggleUserStatus(id, isActive);
        return ResponseEntity.ok(ApiResponse.success("Kullanıcı durumu güncellendi", user));
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Long id) {
        jobService.deleteJobForAdmin(id);
        return ResponseEntity.ok(ApiResponse.success("İlan silindi", null));
    }
}

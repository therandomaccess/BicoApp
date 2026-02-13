package com.bicoapp.controller;

import com.bicoapp.config.JwtAuthFilter;
import com.bicoapp.config.JwtUtils;
import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.Role;
import com.bicoapp.repository.UserRepository;
import com.bicoapp.service.AdminService;
import com.bicoapp.service.JobService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AdminController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("AdminController Integration Tests")
class AdminControllerTest {

    @Autowired private MockMvc mockMvc;

    @MockitoBean private AdminService adminService;
    @MockitoBean private JobService jobService;
    @MockitoBean private JwtUtils jwtUtils;
    @MockitoBean private JwtAuthFilter jwtAuthFilter;
    @MockitoBean private UserRepository userRepository;

    private UserDTO testUserDTO;

    @BeforeEach
    void setUp() {
        testUserDTO = UserDTO.builder()
                .id(1L).fullName("Ahmet Yılmaz")
                .email("ahmet@test.com").role(Role.MUSTAHSIL)
                .active(true).build();
    }

    // ===== GET /api/admin/stats =====

    @Nested
    @DisplayName("GET /api/admin/stats")
    class StatsEndpoint {

        @Test
        @DisplayName("should_Return200WithStats_When_Called")
        void should_Return200WithStats_When_Called() throws Exception {
            Map<String, Object> stats = Map.of(
                    "totalUsers", 100L,
                    "activeJobs", 20L,
                    "completedJobs", 50L,
                    "totalApplications", 200L
            );
            given(adminService.getSystemStats()).willReturn(stats);

            mockMvc.perform(get("/api/admin/stats"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success", is(true)))
                    .andExpect(jsonPath("$.data.totalUsers", is(100)))
                    .andExpect(jsonPath("$.data.activeJobs", is(20)));
        }
    }

    // ===== GET /api/admin/users =====

    @Nested
    @DisplayName("GET /api/admin/users")
    class UsersEndpoint {

        @Test
        @DisplayName("should_Return200WithUserDTOList_When_UsersExist")
        void should_Return200WithUserDTOList_When_UsersExist() throws Exception {
            UserDTO secondUser = UserDTO.builder()
                    .id(2L).fullName("Mehmet Demir")
                    .email("mehmet@test.com").role(Role.ISCI)
                    .active(true).build();
            given(adminService.getAllUsers()).willReturn(List.of(testUserDTO, secondUser));

            mockMvc.perform(get("/api/admin/users"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success", is(true)))
                    .andExpect(jsonPath("$.data", hasSize(2)))
                    .andExpect(jsonPath("$.data[0].full_name", is("Ahmet Yılmaz")));
        }

        @Test
        @DisplayName("should_NotExposePasswordField_When_ReturningUsers")
        void should_NotExposePasswordField_When_ReturningUsers() throws Exception {
            given(adminService.getAllUsers()).willReturn(List.of(testUserDTO));

            mockMvc.perform(get("/api/admin/users"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data[0].password").doesNotExist());
        }
    }

    // ===== PATCH /api/admin/users/{id}/status =====

    @Nested
    @DisplayName("PATCH /api/admin/users/{id}/status")
    class ToggleStatusEndpoint {

        @Test
        @DisplayName("should_Return200_When_StatusToggled")
        void should_Return200_When_StatusToggled() throws Exception {
            UserDTO deactivatedUser = UserDTO.builder()
                    .id(1L).fullName("Ahmet Yılmaz").active(false).build();
            given(adminService.toggleUserStatus(eq(1L), eq(false))).willReturn(deactivatedUser);

            mockMvc.perform(patch("/api/admin/users/1/status")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"active\": false}"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success", is(true)))
                    .andExpect(jsonPath("$.data.active", is(false)));
        }

        @Test
        @DisplayName("should_ReturnError_When_UserNotFound")
        void should_ReturnError_When_UserNotFound() throws Exception {
            given(adminService.toggleUserStatus(eq(999L), any()))
                    .willThrow(new IllegalArgumentException("Kullanıcı bulunamadı: 999"));

            mockMvc.perform(patch("/api/admin/users/999/status")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{\"active\": false}"))
                    .andExpect(status().isBadRequest());
        }
    }

    // ===== DELETE /api/admin/jobs/{id} =====

    @Nested
    @DisplayName("DELETE /api/admin/jobs/{id}")
    class DeleteJobEndpoint {

        @Test
        @DisplayName("should_Return200_When_JobDeleted")
        void should_Return200_When_JobDeleted() throws Exception {
            doNothing().when(jobService).deleteJobForAdmin(1L);

            mockMvc.perform(delete("/api/admin/jobs/1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success", is(true)));

            verify(jobService).deleteJobForAdmin(1L);
        }
    }
}

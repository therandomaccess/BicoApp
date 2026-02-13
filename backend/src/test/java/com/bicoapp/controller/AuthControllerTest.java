package com.bicoapp.controller;

import com.bicoapp.config.JwtAuthFilter;
import com.bicoapp.config.JwtUtils;
import com.bicoapp.dto.AuthResponse;
import com.bicoapp.entity.Role;
import com.bicoapp.repository.UserRepository;
import com.bicoapp.service.AuthService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
@AutoConfigureMockMvc(addFilters = false)
@DisplayName("AuthController Integration Tests")
class AuthControllerTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private ObjectMapper objectMapper;

    @MockitoBean private AuthService authService;
    @MockitoBean private JwtUtils jwtUtils;
    @MockitoBean private JwtAuthFilter jwtAuthFilter;
    @MockitoBean private UserRepository userRepository;

    // ===== REGISTER =====

    @Nested
    @DisplayName("POST /api/auth/register")
    class RegisterEndpoint {

        @Test
        @DisplayName("should_Return201_When_ValidRegistration")
        void should_Return201_When_ValidRegistration() throws Exception {
            AuthResponse authResponse = AuthResponse.builder()
                    .token("jwt-token").tokenType("Bearer")
                    .userId(1L).fullName("Ahmet Yılmaz")
                    .email("ahmet@test.com").role(Role.MUSTAHSIL)
                    .build();
            given(authService.register(any())).willReturn(authResponse);

            Map<String, Object> request = Map.of(
                    "full_name", "Ahmet Yılmaz",
                    "email", "ahmet@test.com",
                    "phone", "05301234567",
                    "password", "sifre123",
                    "role", "MUSTAHSIL",
                    "location", "Çayeli"
            );

            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.success", is(true)))
                    .andExpect(jsonPath("$.data.token", is("jwt-token")))
                    .andExpect(jsonPath("$.data.email", is("ahmet@test.com")));
        }

        @Test
        @DisplayName("should_Return400_When_EmailMissing")
        void should_Return400_When_EmailMissing() throws Exception {
            Map<String, Object> request = Map.of(
                    "full_name", "Ahmet Yılmaz",
                    "phone", "05301234567",
                    "password", "sifre123",
                    "role", "MUSTAHSIL"
            );

            mockMvc.perform(post("/api/auth/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isBadRequest());
        }
    }

    // ===== LOGIN =====

    @Nested
    @DisplayName("POST /api/auth/login")
    class LoginEndpoint {

        @Test
        @DisplayName("should_Return200_When_ValidLogin")
        void should_Return200_When_ValidLogin() throws Exception {
            AuthResponse authResponse = AuthResponse.builder()
                    .token("login-token").tokenType("Bearer")
                    .userId(1L).email("ahmet@test.com")
                    .role(Role.MUSTAHSIL).message("Giriş başarılı!")
                    .build();
            given(authService.login(any())).willReturn(authResponse);

            Map<String, String> request = Map.of(
                    "email", "ahmet@test.com",
                    "password", "sifre123"
            );

            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.success", is(true)))
                    .andExpect(jsonPath("$.data.token", is("login-token")));
        }

        @Test
        @DisplayName("should_ReturnError_When_InvalidCredentials")
        void should_ReturnError_When_InvalidCredentials() throws Exception {
            given(authService.login(any()))
                    .willThrow(new BadCredentialsException("Email veya şifre hatalı"));

            Map<String, String> request = Map.of(
                    "email", "ahmet@test.com",
                    "password", "wrong_password"
            );

            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isUnauthorized());
        }
    }

    // ===== GET /me =====

    @Nested
    @DisplayName("GET /api/auth/me")
    class GetMeEndpoint {

        @Test
        @DisplayName("should_Return401_When_NotAuthenticated")
        void should_Return401_When_NotAuthenticated() throws Exception {
            mockMvc.perform(get("/api/auth/me"))
                    .andExpect(status().isUnauthorized())
                    .andExpect(jsonPath("$.success", is(false)));
        }
    }
}

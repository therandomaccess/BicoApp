package com.bicoapp.service;

import com.bicoapp.config.JwtUtils;
import com.bicoapp.dto.*;
import com.bicoapp.entity.Role;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.UserMapper;
import com.bicoapp.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
@DisplayName("AuthService Unit Tests")
class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtUtils jwtUtils;
    @Mock private AuthenticationManager authenticationManager;
    @Mock private UserMapper userMapper;

    @InjectMocks
    private AuthService authService;

    private User testUser;
    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L)
                .fullName("Ahmet Yılmaz")
                .email("ahmet@test.com")
                .phone("05301234567")
                .password("encoded_password")
                .role(Role.MUSTAHSIL)
                .location("Çayeli")
                .rating(0.0)
                .ratingCount(0)
                .active(true)
                .createdAt(LocalDateTime.now())
                .build();

        registerRequest = RegisterRequest.builder()
                .fullName("Ahmet Yılmaz")
                .email("ahmet@test.com")
                .phone("05301234567")
                .password("sifre123")
                .role(Role.MUSTAHSIL)
                .location("Çayeli")
                .build();

        loginRequest = LoginRequest.builder()
                .email("ahmet@test.com")
                .password("sifre123")
                .build();
    }

    // ===== REGISTER =====

    @Nested
    @DisplayName("register()")
    class Register {

        @Test
        @DisplayName("should_ReturnAuthResponse_When_ValidRegistration")
        void should_ReturnAuthResponse_When_ValidRegistration() {
            // Arrange
            given(userRepository.existsByEmail("ahmet@test.com")).willReturn(false);
            given(userRepository.existsByPhone("05301234567")).willReturn(false);
            given(passwordEncoder.encode("sifre123")).willReturn("encoded_password");
            given(userRepository.save(any(User.class))).willReturn(testUser);
            given(jwtUtils.generateToken(anyMap(), any(User.class))).willReturn("mock-jwt-token");

            // Act
            AuthResponse response = authService.register(registerRequest);

            // Assert
            assertThat(response)
                    .isNotNull()
                    .satisfies(r -> {
                        assertThat(r.getToken()).isEqualTo("mock-jwt-token");
                        assertThat(r.getTokenType()).isEqualTo("Bearer");
                        assertThat(r.getUserId()).isEqualTo(1L);
                        assertThat(r.getFullName()).isEqualTo("Ahmet Yılmaz");
                        assertThat(r.getEmail()).isEqualTo("ahmet@test.com");
                        assertThat(r.getRole()).isEqualTo(Role.MUSTAHSIL);
                    });

            verify(userRepository).save(any(User.class));
        }

        @Test
        @DisplayName("should_ThrowException_When_EmailAlreadyExists")
        void should_ThrowException_When_EmailAlreadyExists() {
            // Arrange
            given(userRepository.existsByEmail("ahmet@test.com")).willReturn(true);

            // Act & Assert
            assertThatThrownBy(() -> authService.register(registerRequest))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessage("Bu email adresi zaten kullanılıyor");

            verify(userRepository, never()).save(any(User.class));
        }

        @Test
        @DisplayName("should_ThrowException_When_PhoneAlreadyExists")
        void should_ThrowException_When_PhoneAlreadyExists() {
            // Arrange
            given(userRepository.existsByEmail("ahmet@test.com")).willReturn(false);
            given(userRepository.existsByPhone("05301234567")).willReturn(true);

            // Act & Assert
            assertThatThrownBy(() -> authService.register(registerRequest))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessage("Bu telefon numarası zaten kullanılıyor");

            verify(userRepository, never()).save(any(User.class));
        }

        @Test
        @DisplayName("should_EncodePassword_When_Registering")
        void should_EncodePassword_When_Registering() {
            // Arrange
            given(userRepository.existsByEmail(anyString())).willReturn(false);
            given(userRepository.existsByPhone(anyString())).willReturn(false);
            given(passwordEncoder.encode("sifre123")).willReturn("$2a$10$encoded");
            given(userRepository.save(any(User.class))).willReturn(testUser);
            given(jwtUtils.generateToken(anyMap(), any(User.class))).willReturn("token");

            // Act
            authService.register(registerRequest);

            // Assert
            verify(passwordEncoder).encode("sifre123");
        }
    }

    // ===== LOGIN =====

    @Nested
    @DisplayName("login()")
    class Login {

        @Test
        @DisplayName("should_ReturnAuthResponse_When_ValidCredentials")
        void should_ReturnAuthResponse_When_ValidCredentials() {
            // Arrange
            given(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                    .willReturn(null);
            given(userRepository.findByEmail("ahmet@test.com")).willReturn(Optional.of(testUser));
            given(jwtUtils.generateToken(anyMap(), any(User.class))).willReturn("login-token");

            // Act
            AuthResponse response = authService.login(loginRequest);

            // Assert
            assertThat(response)
                    .isNotNull()
                    .satisfies(r -> {
                        assertThat(r.getToken()).isEqualTo("login-token");
                        assertThat(r.getTokenType()).isEqualTo("Bearer");
                        assertThat(r.getEmail()).isEqualTo("ahmet@test.com");
                        assertThat(r.getMessage()).isEqualTo("Giriş başarılı!");
                    });
        }

        @Test
        @DisplayName("should_ThrowBadCredentials_When_WrongPassword")
        void should_ThrowBadCredentials_When_WrongPassword() {
            // Arrange
            given(authenticationManager.authenticate(any(UsernamePasswordAuthenticationToken.class)))
                    .willThrow(new BadCredentialsException("Bad credentials"));

            // Act & Assert
            assertThatThrownBy(() -> authService.login(loginRequest))
                    .isInstanceOf(BadCredentialsException.class)
                    .hasMessage("Email veya şifre hatalı");
        }

        @Test
        @DisplayName("should_ThrowException_When_UserNotFound")
        void should_ThrowException_When_UserNotFound() {
            // Arrange
            given(authenticationManager.authenticate(any())).willReturn(null);
            given(userRepository.findByEmail("ahmet@test.com")).willReturn(Optional.empty());

            // Act & Assert
            assertThatThrownBy(() -> authService.login(loginRequest))
                    .isInstanceOf(BadCredentialsException.class)
                    .hasMessage("Kullanıcı bulunamadı");
        }

        @Test
        @DisplayName("should_ThrowException_When_AccountIsDisabled")
        void should_ThrowException_When_AccountIsDisabled() {
            // Arrange
            testUser.setActive(false);
            given(authenticationManager.authenticate(any())).willReturn(null);
            given(userRepository.findByEmail("ahmet@test.com")).willReturn(Optional.of(testUser));

            // Act & Assert
            assertThatThrownBy(() -> authService.login(loginRequest))
                    .isInstanceOf(IllegalStateException.class)
                    .hasMessage("Hesabınız devre dışı bırakılmış");
        }
    }

    // ===== GET CURRENT USER =====

    @Nested
    @DisplayName("getCurrentUser()")
    class GetCurrentUser {

        @Test
        @DisplayName("should_ReturnUserDTO_When_ValidUser")
        void should_ReturnUserDTO_When_ValidUser() {
            // Arrange
            UserDTO expectedDto = UserDTO.builder()
                    .id(1L)
                    .fullName("Ahmet Yılmaz")
                    .email("ahmet@test.com")
                    .role(Role.MUSTAHSIL)
                    .active(true)
                    .build();
            given(userMapper.toDTO(testUser)).willReturn(expectedDto);

            // Act
            UserDTO result = authService.getCurrentUser(testUser);

            // Assert
            assertThat(result)
                    .isNotNull()
                    .satisfies(dto -> {
                        assertThat(dto.getId()).isEqualTo(1L);
                        assertThat(dto.getFullName()).isEqualTo("Ahmet Yılmaz");
                        assertThat(dto.getEmail()).isEqualTo("ahmet@test.com");
                        assertThat(dto.getRole()).isEqualTo(Role.MUSTAHSIL);
                    });

            verify(userMapper).toDTO(testUser);
        }
    }
}

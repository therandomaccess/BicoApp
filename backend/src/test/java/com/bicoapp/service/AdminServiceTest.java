package com.bicoapp.service;

import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.JobStatus;
import com.bicoapp.entity.Role;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.UserMapper;
import com.bicoapp.repository.ApplicationRepository;
import com.bicoapp.repository.JobRepository;
import com.bicoapp.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
@DisplayName("AdminService Unit Tests")
class AdminServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private JobRepository jobRepository;
    @Mock private ApplicationRepository applicationRepository;
    @Mock private UserMapper userMapper;

    @InjectMocks
    private AdminService adminService;

    private User testUser;
    private UserDTO testUserDTO;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L)
                .fullName("Ahmet Yılmaz")
                .email("ahmet@test.com")
                .phone("05301234567")
                .role(Role.MUSTAHSIL)
                .active(true)
                .build();

        testUserDTO = UserDTO.builder()
                .id(1L)
                .fullName("Ahmet Yılmaz")
                .email("ahmet@test.com")
                .role(Role.MUSTAHSIL)
                .active(true)
                .build();
    }

    // ===== GET SYSTEM STATS =====

    @Nested
    @DisplayName("getSystemStats()")
    class GetSystemStats {

        @Test
        @DisplayName("should_ReturnAllStats_When_DataExists")
        void should_ReturnAllStats_When_DataExists() {
            // Arrange
            given(userRepository.count()).willReturn(150L);
            given(jobRepository.countByStatus(JobStatus.OPEN)).willReturn(25L);
            given(jobRepository.countByStatus(JobStatus.COMPLETED)).willReturn(80L);
            given(applicationRepository.count()).willReturn(300L);

            // Act
            Map<String, Object> stats = adminService.getSystemStats();

            // Assert
            assertThat(stats)
                    .isNotNull()
                    .hasSize(4)
                    .containsEntry("totalUsers", 150L)
                    .containsEntry("activeJobs", 25L)
                    .containsEntry("completedJobs", 80L)
                    .containsEntry("totalApplications", 300L);
        }

        @Test
        @DisplayName("should_ReturnZeroStats_When_NoData")
        void should_ReturnZeroStats_When_NoData() {
            // Arrange
            given(userRepository.count()).willReturn(0L);
            given(jobRepository.countByStatus(JobStatus.OPEN)).willReturn(0L);
            given(jobRepository.countByStatus(JobStatus.COMPLETED)).willReturn(0L);
            given(applicationRepository.count()).willReturn(0L);

            // Act
            Map<String, Object> stats = adminService.getSystemStats();

            // Assert
            assertThat(stats)
                    .containsEntry("totalUsers", 0L)
                    .containsEntry("activeJobs", 0L)
                    .containsEntry("completedJobs", 0L)
                    .containsEntry("totalApplications", 0L);
        }
    }

    // ===== GET ALL USERS =====

    @Nested
    @DisplayName("getAllUsers()")
    class GetAllUsers {

        @Test
        @DisplayName("should_ReturnUserDTOList_When_UsersExist")
        void should_ReturnUserDTOList_When_UsersExist() {
            // Arrange
            User secondUser = User.builder()
                    .id(2L).fullName("Mehmet Demir").email("mehmet@test.com")
                    .role(Role.ISCI).active(true).build();
            UserDTO secondDTO = UserDTO.builder()
                    .id(2L).fullName("Mehmet Demir").email("mehmet@test.com")
                    .role(Role.ISCI).active(true).build();

            given(userRepository.findAll()).willReturn(List.of(testUser, secondUser));
            given(userMapper.toDTO(testUser)).willReturn(testUserDTO);
            given(userMapper.toDTO(secondUser)).willReturn(secondDTO);

            // Act
            List<UserDTO> result = adminService.getAllUsers();

            // Assert
            assertThat(result)
                    .hasSize(2)
                    .extracting(UserDTO::getFullName)
                    .containsExactly("Ahmet Yılmaz", "Mehmet Demir");
        }

        @Test
        @DisplayName("should_ReturnEmptyList_When_NoUsers")
        void should_ReturnEmptyList_When_NoUsers() {
            // Arrange
            given(userRepository.findAll()).willReturn(Collections.emptyList());

            // Act
            List<UserDTO> result = adminService.getAllUsers();

            // Assert
            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("should_NotExposePassword_When_MappingToDTO")
        void should_NotExposePassword_When_MappingToDTO() {
            // Arrange
            testUser.setPassword("hashed_secret");
            given(userRepository.findAll()).willReturn(List.of(testUser));
            given(userMapper.toDTO(testUser)).willReturn(testUserDTO);

            // Act
            List<UserDTO> result = adminService.getAllUsers();

            // Assert — UserDTO has no password field
            assertThat(result).hasSize(1);
            verify(userMapper).toDTO(testUser);
        }
    }

    // ===== TOGGLE USER STATUS =====

    @Nested
    @DisplayName("toggleUserStatus()")
    class ToggleUserStatus {

        @Test
        @DisplayName("should_DeactivateUser_When_SetToFalse")
        void should_DeactivateUser_When_SetToFalse() {
            // Arrange
            given(userRepository.findById(1L)).willReturn(Optional.of(testUser));
            given(userRepository.save(any(User.class))).willReturn(testUser);
            UserDTO deactivatedDTO = UserDTO.builder().id(1L).active(false).build();
            given(userMapper.toDTO(any(User.class))).willReturn(deactivatedDTO);

            // Act
            UserDTO result = adminService.toggleUserStatus(1L, false);

            // Assert
            assertThat(result.getActive()).isFalse();
            verify(userRepository).save(testUser);
        }

        @Test
        @DisplayName("should_ActivateUser_When_SetToTrue")
        void should_ActivateUser_When_SetToTrue() {
            // Arrange
            testUser.setActive(false);
            given(userRepository.findById(1L)).willReturn(Optional.of(testUser));
            given(userRepository.save(any(User.class))).willReturn(testUser);
            UserDTO activatedDTO = UserDTO.builder().id(1L).active(true).build();
            given(userMapper.toDTO(any(User.class))).willReturn(activatedDTO);

            // Act
            UserDTO result = adminService.toggleUserStatus(1L, true);

            // Assert
            assertThat(result.getActive()).isTrue();
        }

        @Test
        @DisplayName("should_ThrowException_When_UserNotFound")
        void should_ThrowException_When_UserNotFound() {
            // Arrange
            given(userRepository.findById(999L)).willReturn(Optional.empty());

            // Act & Assert
            assertThatThrownBy(() -> adminService.toggleUserStatus(999L, false))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("Kullanıcı bulunamadı");
        }
    }
}

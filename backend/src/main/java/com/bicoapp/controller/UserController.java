package com.bicoapp.controller;

import com.bicoapp.dto.ApiResponse;
import com.bicoapp.dto.ChangePasswordRequest;
import com.bicoapp.dto.UpdateProfileRequest;
import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.User;
import com.bicoapp.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PutMapping("/me")
    public ResponseEntity<ApiResponse<UserDTO>> updateProfile(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody UpdateProfileRequest request) {
        UserDTO updatedUser = userService.updateProfile(user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Profil başarıyla güncellendi", updatedUser));
    }

    @PutMapping("/me/password")
    public ResponseEntity<ApiResponse<Void>> changePassword(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(user.getId(), request);
        return ResponseEntity.ok(ApiResponse.success("Şifreniz başarıyla değiştirildi", null));
    }

    // Public Endpoint: Forgot Password
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<String>> forgotPassword(@RequestParam String email) {
        userService.initiateForgotPassword(email);
        // Güvenlik gerekçesiyle her zaman başarılı dönüyoruz (Kullanıcı var mı yok mu ifşa etmemek için)
        // Ancak MVP'de geliştiriciye yardımcı olmak için token loga basıldı.
        return ResponseEntity.ok(ApiResponse.success("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi", null));
    }

    // Public Endpoint: Reset Password
    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<Void>> resetPassword(
            @RequestParam String token,
            @RequestParam String newPassword) {
        userService.resetPassword(token, newPassword);
        return ResponseEntity.ok(ApiResponse.success("Şifreniz başarıyla sıfırlandı. Yeni şifrenizle giriş yapabilirsiniz.", null));
    }
}

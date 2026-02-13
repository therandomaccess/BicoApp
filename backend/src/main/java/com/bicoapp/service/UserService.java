package com.bicoapp.service;

import com.bicoapp.dto.ChangePasswordRequest;
import com.bicoapp.dto.UpdateProfileRequest;
import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.UserMapper;
import com.bicoapp.repository.UserRepository;
import com.bicoapp.service.interfaces.IUserService;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

/**
 * User Service Implementation
 * Implements IUserService for DIP compliance
 * Uses UserMapper for SRP compliance
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class UserService implements IUserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    // In-memory token store for MVP
    private final Map<String, String> resetTokens = new ConcurrentHashMap<>();

    @Override
    @Transactional
    public UserDTO updateProfile(@NonNull Long userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Kullanıcı bulunamadı"));

        if (!user.getPhone().equals(request.getPhone()) && 
            userRepository.existsByPhone(request.getPhone())) {
            throw new IllegalArgumentException("Bu telefon numarası başka bir kullanıcı tarafından kullanılıyor");
        }

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setLocation(request.getLocation());
        user.setBio(request.getBio());

        User updatedUser = userRepository.save(user);
        return userMapper.toDTO(updatedUser);
    }

    @Override
    @Transactional
    public void changePassword(@NonNull Long userId, ChangePasswordRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Kullanıcı bulunamadı"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Mevcut şifre hatalı");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    @Override
    public void initiateForgotPassword(String email) {
        if (!userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Bu e-posta adresiyle kayıtlı kullanıcı bulunamadı");
        }

        String token = UUID.randomUUID().toString();
        resetTokens.put(token, email);
        
        log.info("========================================");
        log.info("ŞİFRE SIFIRLAMA TALEBİ: {}", email);
        log.info("Reset Token: {}", token);
        log.info("Link: (Frontend URL)/reset-password?token={}", token);
        log.info("========================================");
    }

    @Override
    @Transactional
    public void resetPassword(String token, String newPassword) {
        String email = resetTokens.get(token);
        if (email == null) {
            throw new IllegalArgumentException("Geçersiz veya süresi dolmuş token");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Kullanıcı bulunamadı"));

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        resetTokens.remove(token);
    }
}

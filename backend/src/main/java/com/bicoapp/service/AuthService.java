package com.bicoapp.service;

import com.bicoapp.config.JwtUtils;
import com.bicoapp.dto.*;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.UserMapper;
import com.bicoapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.NonNull;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final AuthenticationManager authenticationManager;
    private final UserMapper userMapper;

    @Transactional
    @SuppressWarnings("null")
    public AuthResponse register(@NonNull RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Bu email adresi zaten kullanılıyor");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new IllegalArgumentException("Bu telefon numarası zaten kullanılıyor");
        }

        @NonNull User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phone(request.getPhone())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .location(request.getLocation())
                .rating(0.0)
                .ratingCount(0)
                .active(true)
                .build();

        user = userRepository.save(user);
        String token = generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .message("Kayıt başarılı! Hoş geldiniz.")
                .build();
    }

    public AuthResponse login(@NonNull LoginRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );
        } catch (BadCredentialsException e) {
            throw new BadCredentialsException("Email veya şifre hatalı");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Kullanıcı bulunamadı"));

        if (!user.getActive()) {
            throw new IllegalStateException("Hesabınız devre dışı bırakılmış");
        }

        String token = generateToken(user);

        return AuthResponse.builder()
                .token(token)
                .tokenType("Bearer")
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .message("Giriş başarılı!")
                .build();
    }

    public UserDTO getCurrentUser(User user) {
        return userMapper.toDTO(user);
    }

    private String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("role", user.getRole().name());
        claims.put("userId", user.getId());
        return jwtUtils.generateToken(claims, user);
    }
}

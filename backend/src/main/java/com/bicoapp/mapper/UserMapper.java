package com.bicoapp.mapper;

import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.User;
import org.springframework.stereotype.Component;

/**
 * User Mapper - SRP Compliance
 * Single responsibility: Convert User entity to DTO
 */
@Component
public class UserMapper {
    
    public UserDTO toDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .role(user.getRole())
                .location(user.getLocation())
                .rating(user.getRating())
                .ratingCount(user.getRatingCount())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .active(user.getActive())
                .bio(user.getBio())
                .build();
    }
}

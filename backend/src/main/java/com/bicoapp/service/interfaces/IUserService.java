package com.bicoapp.service.interfaces;

import com.bicoapp.dto.ChangePasswordRequest;
import com.bicoapp.dto.UpdateProfileRequest;
import com.bicoapp.dto.UserDTO;

/**
 * User Service Interface - DIP Compliance
 */
public interface IUserService {
    
    UserDTO updateProfile(Long userId, UpdateProfileRequest request);
    
    void changePassword(Long userId, ChangePasswordRequest request);
    
    void initiateForgotPassword(String email);
    
    void resetPassword(String token, String newPassword);
}

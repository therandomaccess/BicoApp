package com.bicoapp.service.interfaces;

import com.bicoapp.dto.UserDTO;

import java.util.List;
import java.util.Map;

public interface IAdminService {

    Map<String, Object> getSystemStats();

    List<UserDTO> getAllUsers();

    UserDTO toggleUserStatus(Long userId, Boolean isActive);
}

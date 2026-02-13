package com.bicoapp.service;


import com.bicoapp.dto.UserDTO;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.UserMapper;
import com.bicoapp.repository.ApplicationRepository;
import com.bicoapp.repository.JobRepository;
import com.bicoapp.repository.UserRepository;
import com.bicoapp.service.interfaces.IAdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService implements IAdminService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserMapper userMapper;

    @Override
    public Map<String, Object> getSystemStats() {
        Map<String, Object> stats = new HashMap<>();
        
        long totalUsers = userRepository.count();
        long activeJobs = jobRepository.countByStatus(com.bicoapp.entity.JobStatus.OPEN);
        long completedJobs = jobRepository.countByStatus(com.bicoapp.entity.JobStatus.COMPLETED);
        long totalApplications = applicationRepository.count();

        stats.put("totalUsers", totalUsers);
        stats.put("activeJobs", activeJobs);
        stats.put("completedJobs", completedJobs);
        stats.put("totalApplications", totalApplications);

        return stats;
    }

    @Override
    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(userMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public UserDTO toggleUserStatus(@lombok.NonNull Long userId, Boolean isActive) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("Kullanıcı bulunamadı: " + userId));
        
        user.setActive(isActive);
        return userMapper.toDTO(userRepository.save(user));
    }
}

package com.bicoapp.repository;

import com.bicoapp.entity.User;
import com.bicoapp.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findByPhone(String phone);
    
    boolean existsByEmail(String email);
    
    boolean existsByPhone(String phone);
    
    List<User> findByRole(Role role);
    
    List<User> findByLocationContainingIgnoreCase(String location);
    
    List<User> findByRoleAndLocationContainingIgnoreCase(Role role, String location);
}

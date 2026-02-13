package com.bicoapp.repository;

import com.bicoapp.entity.Application;
import com.bicoapp.entity.ApplicationStatus;
import com.bicoapp.entity.Job;
import com.bicoapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    
    // Bir ilana yapılan başvurular
    List<Application> findByJobOrderByCreatedAtDesc(Job job);
    
    Page<Application> findByJob(Job job, Pageable pageable);
    
    // Bir işçinin tüm başvuruları
    List<Application> findByApplicantOrderByCreatedAtDesc(User applicant);
    
    Page<Application> findByApplicant(User applicant, Pageable pageable);
    
    // Belirli bir ilana belirli bir işçinin başvurusu var mı?
    Optional<Application> findByJobAndApplicant(Job job, User applicant);
    
    boolean existsByJobAndApplicant(Job job, User applicant);
    
    // Duruma göre başvurular
    List<Application> findByJobAndStatus(Job job, ApplicationStatus status);
    
    List<Application> findByApplicantAndStatus(User applicant, ApplicationStatus status);
    
    // İstatistikler
    long countByJob(Job job);
    
    long countByJobAndStatus(Job job, ApplicationStatus status);
    
    long countByApplicant(User applicant);
}

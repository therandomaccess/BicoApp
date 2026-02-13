package com.bicoapp.repository;

import com.bicoapp.entity.Job;
import com.bicoapp.entity.JobStatus;
import com.bicoapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {
    
    // Müstahsilin kendi ilanları
    List<Job> findByOwnerOrderByCreatedAtDesc(User owner);
    
    Page<Job> findByOwner(User owner, Pageable pageable);
    
    // Duruma göre ilanlar
    List<Job> findByStatus(JobStatus status);
    
    Page<Job> findByStatus(JobStatus status, Pageable pageable);
    
    // Açık ilanları listele (işçiler için)
    Page<Job> findByStatusOrderByCreatedAtDesc(JobStatus status, Pageable pageable);
    
    // Konum bazlı arama
    Page<Job> findByStatusAndLocationContainingIgnoreCase(
            JobStatus status, String location, Pageable pageable);
    
    // Gelişmiş filtreleme sorgusu
    @Query("SELECT j FROM Job j WHERE j.status = :status " +
           "AND (:location IS NULL OR LOWER(CAST(j.location AS string)) LIKE LOWER(CONCAT('%', CAST(:location AS string), '%'))) " +
           "AND (:minWage IS NULL OR j.dailyWage >= :minWage) " +
           "AND (:maxWage IS NULL OR j.dailyWage <= :maxWage) " +
           "AND (:startDate IS NULL OR j.startDate >= :startDate)")
    Page<Job> findJobsWithFilters(
            @Param("status") JobStatus status,
            @Param("location") String location,
            @Param("minWage") BigDecimal minWage,
            @Param("maxWage") BigDecimal maxWage,
            @Param("startDate") LocalDate startDate,
            Pageable pageable);
    
    // İstatistikler için
    long countByStatus(JobStatus status);
    
    long countByOwner(User owner);
}

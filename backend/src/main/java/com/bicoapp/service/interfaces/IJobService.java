package com.bicoapp.service.interfaces;

import com.bicoapp.dto.JobDTO;
import com.bicoapp.dto.JobRequest;
import com.bicoapp.entity.JobStatus;
import com.bicoapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Job Service Interface - DIP Compliance
 * Allows for multiple implementations and easier testing
 */
public interface IJobService {
    
    JobDTO createJob(JobRequest request, User owner);
    
    Page<JobDTO> getOpenJobs(Pageable pageable);
    
    Page<JobDTO> searchJobs(String location, BigDecimal minWage, BigDecimal maxWage, 
                            LocalDate startDate, Pageable pageable);
    
    JobDTO getJobById(Long id);
    
    Page<JobDTO> getMyJobs(User owner, Pageable pageable);
    
    JobDTO updateJobStatus(Long jobId, JobStatus newStatus, User owner);
    
    void deleteJob(Long jobId, User owner);
    
    void deleteJobForAdmin(Long jobId);
}

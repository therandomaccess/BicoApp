package com.bicoapp.service.interfaces;

import com.bicoapp.dto.ApplicationDTO;
import com.bicoapp.dto.ApplicationRequest;
import com.bicoapp.entity.ApplicationStatus;
import com.bicoapp.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * Application Service Interface - DIP Compliance
 */
public interface IApplicationService {
    
    ApplicationDTO applyToJob(Long jobId, ApplicationRequest request, User applicant);
    
    List<ApplicationDTO> getJobApplications(Long jobId, User owner);
    
    Page<ApplicationDTO> getMyApplications(User applicant, Pageable pageable);
    
    ApplicationDTO updateApplicationStatus(Long applicationId, ApplicationStatus newStatus, 
                                           String ownerNote, User owner);
    
    void withdrawApplication(Long applicationId, User applicant);
}

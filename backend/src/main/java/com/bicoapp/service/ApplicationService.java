package com.bicoapp.service;

import com.bicoapp.dto.ApplicationDTO;
import com.bicoapp.dto.ApplicationRequest;
import com.bicoapp.entity.*;
import com.bicoapp.mapper.ApplicationMapper;
import com.bicoapp.repository.ApplicationRepository;
import com.bicoapp.repository.JobRepository;
import com.bicoapp.service.interfaces.IApplicationService;
import lombok.RequiredArgsConstructor;
import lombok.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Application Service Implementation
 * Implements IApplicationService for DIP compliance
 * Uses ApplicationMapper for SRP compliance
 */
@Service
@RequiredArgsConstructor
public class ApplicationService implements IApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final ApplicationMapper applicationMapper;

    @Override
    @Transactional
    @SuppressWarnings("null")
    public ApplicationDTO applyToJob(@NonNull Long jobId, @NonNull ApplicationRequest request, @NonNull User applicant) {
        if (applicant.getRole() != Role.ISCI) {
            throw new IllegalStateException("Sadece işçiler iş ilanlarına başvurabilir");
        }

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("İlan bulunamadı: " + jobId));

        if (job.getStatus() != JobStatus.OPEN) {
            throw new IllegalStateException("Bu ilan artık başvuruya kapalı");
        }

        if (applicationRepository.existsByJobAndApplicant(job, applicant)) {
            throw new IllegalStateException("Bu ilana zaten başvurdunuz");
        }

        @NonNull Application application = Application.builder()
                .job(job)
                .applicant(applicant)
                .message(request.getMessage())
                .status(ApplicationStatus.PENDING)
                .build();

        return applicationMapper.toDTO(applicationRepository.save(application));
    }

    @Override
    public List<ApplicationDTO> getJobApplications(@NonNull Long jobId, @NonNull User owner) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("İlan bulunamadı: " + jobId));

        if (!job.getOwner().getId().equals(owner.getId())) {
            throw new IllegalStateException("Bu ilanın başvurularını görme yetkiniz yok");
        }

        return applicationRepository.findByJobOrderByCreatedAtDesc(job)
                .stream()
                .map(applicationMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public Page<ApplicationDTO> getMyApplications(User applicant, Pageable pageable) {
        return applicationRepository.findByApplicant(applicant, pageable)
                .map(applicationMapper::toDTO);
    }

    @Override
    @Transactional
    public ApplicationDTO updateApplicationStatus(@NonNull Long applicationId, @NonNull ApplicationStatus newStatus, 
                                                   String ownerNote, @NonNull User owner) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new IllegalArgumentException("Başvuru bulunamadı: " + applicationId));

        if (!application.getJob().getOwner().getId().equals(owner.getId())) {
            throw new IllegalStateException("Bu başvuruyu değiştirme yetkiniz yok");
        }

        application.setStatus(newStatus);
        if (ownerNote != null) {
            application.setOwnerNote(ownerNote);
        }

        application = applicationRepository.save(application);
        return applicationMapper.toDTO(application);
    }

    @Override
    @Transactional
    public void withdrawApplication(@NonNull Long applicationId, @NonNull User applicant) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new IllegalArgumentException("Başvuru bulunamadı: " + applicationId));

        if (!application.getApplicant().getId().equals(applicant.getId())) {
            throw new IllegalStateException("Bu başvuruyu geri çekme yetkiniz yok");
        }

        application.setStatus(ApplicationStatus.WITHDRAWN);
        applicationRepository.save(application);
    }
}

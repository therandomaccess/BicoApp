package com.bicoapp.service;

import com.bicoapp.dto.JobDTO;
import com.bicoapp.dto.JobRequest;
import com.bicoapp.entity.Job;
import com.bicoapp.entity.JobStatus;
import com.bicoapp.entity.Role;
import com.bicoapp.entity.User;
import com.bicoapp.mapper.JobMapper;
import com.bicoapp.repository.JobRepository;
import com.bicoapp.service.interfaces.IJobService;
import lombok.RequiredArgsConstructor;
import lombok.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Job Service Implementation
 * Implements IJobService for DIP compliance
 * Uses JobMapper for SRP compliance
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class JobService implements IJobService {

    private final JobRepository jobRepository;
    private final JobMapper jobMapper;

    @Override
    @Transactional
    @SuppressWarnings("null")
    public JobDTO createJob(@NonNull JobRequest request, @NonNull User owner) {
        if (owner.getRole() != Role.MUSTAHSIL) {
            throw new IllegalStateException("Sadece müstahsiller iş ilanı oluşturabilir");
        }

        @NonNull Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .dailyWage(request.getDailyWage())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .workerCount(request.getWorkerCount())
                .includesMeal(request.getIncludesMeal())
                .includesAccommodation(request.getIncludesAccommodation())
                .includesTransport(request.getIncludesTransport())
                .owner(owner)
                .status(JobStatus.OPEN)
                .build();

        return jobMapper.toDTO(jobRepository.save(job));
    }

    @Override
    public Page<JobDTO> getOpenJobs(Pageable pageable) {
        return jobRepository.findByStatusOrderByCreatedAtDesc(JobStatus.OPEN, pageable)
                .map(jobMapper::toDTO);
    }

    @Override
    public Page<JobDTO> searchJobs(String location, BigDecimal minWage, BigDecimal maxWage, 
                                   LocalDate startDate, Pageable pageable) {
        return jobRepository.findJobsWithFilters(
                JobStatus.OPEN, location, minWage, maxWage, startDate, pageable
        ).map(jobMapper::toDTO);
    }

    @Override
    public JobDTO getJobById(@NonNull Long id) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("İlan bulunamadı: " + id));
        return jobMapper.toDTO(job);
    }

    @Override
    public Page<JobDTO> getMyJobs(User owner, Pageable pageable) {
        return jobRepository.findByOwner(owner, pageable)
                .map(jobMapper::toDTO);
    }

    @Override
    @Transactional
    public JobDTO updateJobStatus(@NonNull Long jobId, @NonNull JobStatus newStatus, @NonNull User owner) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("İlan bulunamadı: " + jobId));

        if (!job.getOwner().getId().equals(owner.getId())) {
            throw new IllegalStateException("Bu ilana erişim yetkiniz yok");
        }

        job.setStatus(newStatus);
        job = jobRepository.save(job);
        return jobMapper.toDTO(job);
    }

    @Override
    @Transactional
    public void deleteJob(@NonNull Long jobId, @NonNull User owner) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("İlan bulunamadı: " + jobId));

        if (!job.getOwner().getId().equals(owner.getId())) {
            throw new IllegalStateException("Bu ilana erişim yetkiniz yok");
        }

        jobRepository.delete(job);
    }

    @Override
    @Transactional
    public void deleteJobForAdmin(@NonNull Long jobId) {
        if (!jobRepository.existsById(jobId)) {
            throw new IllegalArgumentException("İlan bulunamadı: " + jobId);
        }
        jobRepository.deleteById(jobId);
    }
}

package com.seshathri.jobtracker.controller;

import com.seshathri.jobtracker.model.JobApplication;
import com.seshathri.jobtracker.repository.JobApplicationRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    private final JobApplicationRepository repository;

    public JobApplicationController(JobApplicationRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<JobApplication> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public JobApplication create(@Valid @RequestBody JobApplication application) {
        return repository.save(application);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> update(@PathVariable Long id,
                                                 @Valid @RequestBody JobApplication updated) {
        return repository.findById(id)
                .map(existing -> {
                    existing.setCompany(updated.getCompany());
                    existing.setRole(updated.getRole());
                    existing.setStatus(updated.getStatus());
                    existing.setAppliedDate(updated.getAppliedDate());
                    existing.setNotes(updated.getNotes());
                    return ResponseEntity.ok(repository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}

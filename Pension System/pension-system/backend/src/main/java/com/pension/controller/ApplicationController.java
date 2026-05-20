package com.pension.controller;

import com.pension.dto.Dto;
import com.pension.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<Dto.ApplicationResponse> create(
            @Valid @RequestBody Dto.CreateApplicationRequest req,
            Authentication auth) {
        return ResponseEntity.ok(
            applicationService.createApplication(
                req, auth.getName()));
    }

    @GetMapping
    public ResponseEntity<List<Dto.ApplicationResponse>> getAll(
            Authentication auth) {
        return ResponseEntity.ok(
            applicationService.getApplicationsForUser(
                auth.getName()));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Dto.ApplicationResponse>> getPending(
            Authentication auth) {
        return ResponseEntity.ok(
            applicationService.getPendingForRole(auth.getName()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Dto.ApplicationResponse> getById(
            @PathVariable String id) {
        return ResponseEntity.ok(
            applicationService.getById(id));
    }

    @PostMapping("/{id}/action")
    public ResponseEntity<Dto.ApplicationResponse> action(
            @PathVariable String id,
            @RequestBody Dto.ActionRequest req,
            Authentication auth) {
        return ResponseEntity.ok(
            applicationService.takeAction(
                id, req, auth.getName()));
    }

    @GetMapping("/stats")
    public ResponseEntity<Dto.DashboardStats> stats() {
        return ResponseEntity.ok(
            applicationService.getDashboardStats());
    }
}
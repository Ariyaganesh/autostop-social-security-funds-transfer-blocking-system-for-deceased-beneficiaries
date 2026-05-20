package com.pension.service;

import com.pension.dto.Dto;
import com.pension.entity.Application;
import com.pension.entity.ApplicationHistory;
import com.pension.entity.User;
import com.pension.enums.ApplicationStatus;
import com.pension.enums.Role;
import com.pension.repository.ApplicationRepository;
import com.pension.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    private static final Map<ApplicationStatus, ApplicationStatus>
        NEXT_STATUS = Map.of(
            ApplicationStatus.PENDING_VAO,
                ApplicationStatus.PENDING_TAHSILDAR,
            ApplicationStatus.PENDING_TAHSILDAR,
                ApplicationStatus.PENDING_SOCIAL_WELFARE,
            ApplicationStatus.PENDING_SOCIAL_WELFARE,
                ApplicationStatus.PENDING_TREASURY,
            ApplicationStatus.PENDING_TREASURY,
                ApplicationStatus.PENDING_BANK,
            ApplicationStatus.PENDING_BANK,
                ApplicationStatus.COMPLETED
    );

    private static final Map<ApplicationStatus, Role>
        ROLE_FOR_STATUS = Map.of(
            ApplicationStatus.PENDING_VAO,            Role.VAO,
            ApplicationStatus.PENDING_TAHSILDAR,      Role.TAHSILDAR,
            ApplicationStatus.PENDING_SOCIAL_WELFARE, Role.SOCIAL_WELFARE,
            ApplicationStatus.PENDING_TREASURY,       Role.TREASURY,
            ApplicationStatus.PENDING_BANK,           Role.BANK
    );

    private static final Map<ApplicationStatus, String>
        STAGE_LABEL = Map.of(
            ApplicationStatus.PENDING_VAO,
                "VAO_APPROVED",
            ApplicationStatus.PENDING_TAHSILDAR,
                "TAHSILDAR_APPROVED",
            ApplicationStatus.PENDING_SOCIAL_WELFARE,
                "WELFARE_APPROVED",
            ApplicationStatus.PENDING_TREASURY,
                "TREASURY_VERIFIED",
            ApplicationStatus.PENDING_BANK,
                "BANK_PROCESSED"
    );

    @Transactional
    public Dto.ApplicationResponse createApplication(
            Dto.CreateApplicationRequest req, String username) {

        User family = userRepository.findByUsername(username)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        String id = generateApplicationId();

        Application app = Application.builder()
                .id(id)
                .familyUser(family)
                .applicantName(family.getFullName())
                .applicantRelation(req.getApplicantRelation())
                .applicantPhone(req.getApplicantPhone())
                .applicantAddress(req.getApplicantAddress())
                .deceasedName(req.getDeceasedName())
                .deceasedDod(req.getDeceasedDod())
                .deceasedAge(req.getDeceasedAge())
                .deceasedAadhar(req.getDeceasedAadhar())
                .bankAccount(req.getBankAccount())
                .bankName(req.getBankName())
                .ifscCode(req.getIfscCode())
                .status(ApplicationStatus.PENDING_VAO)
                .submittedDate(LocalDate.now())
                .build();

        ApplicationHistory history = ApplicationHistory.builder()
                .application(app)
                .stage("SUBMITTED")
                .actionByUserId(family.getId())
                .actionByName(family.getFullName())
                .note("Application submitted by family")
                .build();

        app.getHistory().add(history);
        applicationRepository.save(app);
        return toResponse(app);
    }

    public List<Dto.ApplicationResponse> getApplicationsForUser(
            String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        List<Application> apps;
        if (user.getRole() == Role.FAMILY) {
            apps = applicationRepository
                .findByFamilyUserId(user.getId());
        } else {
            apps = applicationRepository.findAll();
        }
        return apps.stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }

    public List<Dto.ApplicationResponse> getPendingForRole(
            String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        ApplicationStatus pendingStatus =
            getPendingStatusForRole(user.getRole());
        if (pendingStatus == null) return List.of();

        return applicationRepository.findByStatus(pendingStatus)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public Dto.ApplicationResponse getById(String id) {
        Application app = applicationRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException(
                        "Application not found: " + id));
        return toResponse(app);
    }

    @Transactional
    public Dto.ApplicationResponse takeAction(
            String appId,
            Dto.ActionRequest req,
            String username) {

        User officer = userRepository.findByUsername(username)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Application app = applicationRepository.findById(appId)
                .orElseThrow(() ->
                    new RuntimeException("Application not found"));

        Role expectedRole = ROLE_FOR_STATUS.get(app.getStatus());
        if (expectedRole == null ||
                !officer.getRole().equals(expectedRole)) {
            throw new RuntimeException(
                "You are not authorized to act on this application.");
        }

        if ("APPROVE".equalsIgnoreCase(req.getAction())) {
            ApplicationStatus next =
                NEXT_STATUS.get(app.getStatus());
            String stageLabel =
                STAGE_LABEL.get(app.getStatus());
            app.setStatus(next);
            if (next == ApplicationStatus.COMPLETED) {
                app.setCompletedDate(LocalDate.now());
            }
            ApplicationHistory h = ApplicationHistory.builder()
                    .application(app)
                    .stage(stageLabel)
                    .actionByUserId(officer.getId())
                    .actionByName(officer.getFullName())
                    .note(req.getNote() != null ?
                        req.getNote() : "Approved")
                    .build();
            app.getHistory().add(h);

        } else if ("REJECT".equalsIgnoreCase(req.getAction())) {
            app.setStatus(ApplicationStatus.REJECTED);
            ApplicationHistory h = ApplicationHistory.builder()
                    .application(app)
                    .stage("REJECTED")
                    .actionByUserId(officer.getId())
                    .actionByName(officer.getFullName())
                    .note(req.getNote() != null ?
                        req.getNote() : "Rejected")
                    .build();
            app.getHistory().add(h);
        } else {
            throw new RuntimeException(
                "Invalid action. Use APPROVE or REJECT.");
        }

        applicationRepository.save(app);
        return toResponse(app);
    }

    public Dto.DashboardStats getDashboardStats() {
        return Dto.DashboardStats.builder()
            .total(applicationRepository.count())
            .pendingVao(applicationRepository.countByStatus(
                ApplicationStatus.PENDING_VAO))
            .pendingTahsildar(applicationRepository.countByStatus(
                ApplicationStatus.PENDING_TAHSILDAR))
            .pendingSocialWelfare(applicationRepository.countByStatus(
                ApplicationStatus.PENDING_SOCIAL_WELFARE))
            .pendingTreasury(applicationRepository.countByStatus(
                ApplicationStatus.PENDING_TREASURY))
            .pendingBank(applicationRepository.countByStatus(
                ApplicationStatus.PENDING_BANK))
            .completed(applicationRepository.countByStatus(
                ApplicationStatus.COMPLETED))
            .rejected(applicationRepository.countByStatus(
                ApplicationStatus.REJECTED))
            .inProgress(applicationRepository.countInProgress())
            .build();
    }

    private ApplicationStatus getPendingStatusForRole(Role role) {
        return switch (role) {
            case VAO            -> ApplicationStatus.PENDING_VAO;
            case TAHSILDAR      -> ApplicationStatus.PENDING_TAHSILDAR;
            case SOCIAL_WELFARE ->
                ApplicationStatus.PENDING_SOCIAL_WELFARE;
            case TREASURY       -> ApplicationStatus.PENDING_TREASURY;
            case BANK           -> ApplicationStatus.PENDING_BANK;
            default             -> null;
        };
    }

    private String generateApplicationId() {
        long count = applicationRepository.count() + 1;
        return "APP-" + String.format("%03d", count);
    }

    private Dto.ApplicationResponse toResponse(Application app) {
        List<Dto.HistoryResponse> historyList =
            app.getHistory().stream()
                .map(h -> Dto.HistoryResponse.builder()
                        .id(h.getId())
                        .stage(h.getStage())
                        .actionByUserId(h.getActionByUserId())
                        .actionByName(h.getActionByName())
                        .note(h.getNote())
                        .actionDate(h.getActionDate())
                        .build())
                .collect(Collectors.toList());

        return Dto.ApplicationResponse.builder()
                .id(app.getId())
                .familyUserId(app.getFamilyUser().getId())
                .applicantName(app.getApplicantName())
                .applicantRelation(app.getApplicantRelation())
                .applicantPhone(app.getApplicantPhone())
                .applicantAddress(app.getApplicantAddress())
                .deceasedName(app.getDeceasedName())
                .deceasedDod(app.getDeceasedDod())
                .deceasedAge(app.getDeceasedAge())
                .deceasedAadhar(app.getDeceasedAadhar())
                .bankAccount(app.getBankAccount())
                .bankName(app.getBankName())
                .ifscCode(app.getIfscCode())
                .pensionAmount(app.getPensionAmount())
                .status(app.getStatus())
                .statusLabel(app.getStatus().name()
                    .replace("_", " "))
                .submittedDate(app.getSubmittedDate())
                .completedDate(app.getCompletedDate())
                .history(historyList)
                .build();
    }
}
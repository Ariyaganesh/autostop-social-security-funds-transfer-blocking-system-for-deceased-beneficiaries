package com.pension.dto;

import com.pension.enums.ApplicationStatus;
import com.pension.enums.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class Dto {

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class LoginRequest {
        @NotBlank private String username;
        @NotBlank private String password;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class LoginResponse {
        private String token;
        private String username;
        private String fullName;
        private Role role;
        private Long userId;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class CreateApplicationRequest {
        @NotBlank private String deceasedName;
        @NotNull  private LocalDate deceasedDod;
        @NotNull  private Integer deceasedAge;
        private String deceasedAadhar;
        @NotBlank private String applicantRelation;
        private String applicantPhone;
        private String applicantAddress;
        @NotBlank private String bankAccount;
        private String bankName;
        private String ifscCode;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ApplicationResponse {
        private String id;
        private Long familyUserId;
        private String applicantName;
        private String applicantRelation;
        private String applicantPhone;
        private String applicantAddress;
        private String deceasedName;
        private LocalDate deceasedDod;
        private Integer deceasedAge;
        private String deceasedAadhar;
        private String bankAccount;
        private String bankName;
        private String ifscCode;
        private BigDecimal pensionAmount;
        private ApplicationStatus status;
        private String statusLabel;
        private LocalDate submittedDate;
        private LocalDate completedDate;
        private List<HistoryResponse> history;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class HistoryResponse {
        private Long id;
        private String stage;
        private Long actionByUserId;
        private String actionByName;
        private String note;
        private LocalDateTime actionDate;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class ActionRequest {
        @NotBlank private String action;
        private String note;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class DashboardStats {
        private long total;
        private long pendingVao;
        private long pendingTahsildar;
        private long pendingSocialWelfare;
        private long pendingTreasury;
        private long pendingBank;
        private long completed;
        private long rejected;
        private long inProgress;
    }
}
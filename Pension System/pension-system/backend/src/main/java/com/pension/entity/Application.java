package com.pension.entity;

import com.pension.enums.ApplicationStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Application {

    @Id
    @Column(length = 20)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "family_user_id", nullable = false)
    private User familyUser;

    @Column(name = "applicant_name", nullable = false)
    private String applicantName;

    @Column(name = "applicant_relation", nullable = false)
    private String applicantRelation;

    @Column(name = "applicant_phone")
    private String applicantPhone;

    @Column(name = "applicant_address", columnDefinition = "TEXT")
    private String applicantAddress;

    @Column(name = "deceased_name", nullable = false)
    private String deceasedName;

    @Column(name = "deceased_dod", nullable = false)
    private LocalDate deceasedDod;

    @Column(name = "deceased_age")
    private Integer deceasedAge;

    @Column(name = "deceased_aadhar")
    private String deceasedAadhar;

    @Column(name = "bank_account", nullable = false)
    private String bankAccount;

    @Column(name = "bank_name")
    private String bankName;

    @Column(name = "ifsc_code")
    private String ifscCode;

    @Column(name = "pension_amount")
    @Builder.Default
    private BigDecimal pensionAmount = new BigDecimal("5000.00");

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private ApplicationStatus status = ApplicationStatus.PENDING_VAO;

    @Column(name = "submitted_date", nullable = false)
    private LocalDate submittedDate;

    @Column(name = "completed_date")
    private LocalDate completedDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "application",
               cascade = CascadeType.ALL,
               fetch = FetchType.LAZY)
    @Builder.Default
    private List<ApplicationHistory> history = new ArrayList<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
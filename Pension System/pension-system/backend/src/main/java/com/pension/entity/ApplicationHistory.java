package com.pension.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "application_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    @Column(nullable = false, length = 50)
    private String stage;

    @Column(name = "action_by_user_id", nullable = false)
    private Long actionByUserId;

    @Column(name = "action_by_name", nullable = false, length = 100)
    private String actionByName;

    @Column(columnDefinition = "TEXT")
    private String note;

    @Column(name = "action_date")
    private LocalDateTime actionDate;

    @PrePersist
    protected void onCreate() {
        actionDate = LocalDateTime.now();
    }
}
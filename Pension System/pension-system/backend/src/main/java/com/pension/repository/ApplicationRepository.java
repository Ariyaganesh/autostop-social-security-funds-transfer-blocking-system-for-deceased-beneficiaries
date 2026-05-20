package com.pension.repository;

import com.pension.entity.Application;
import com.pension.enums.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApplicationRepository
        extends JpaRepository<Application, String> {

    List<Application> findByFamilyUserId(Long familyUserId);

    List<Application> findByStatus(ApplicationStatus status);

    long countByStatus(ApplicationStatus status);

    @Query("SELECT COUNT(a) FROM Application a " +
           "WHERE a.status NOT IN ('COMPLETED', 'REJECTED')")
    long countInProgress();

    List<Application> findByDeceasedNameContainingIgnoreCase(String name);
}
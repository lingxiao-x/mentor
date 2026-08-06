package com.lingxiao.mentor.repository;

import com.lingxiao.mentor.entity.ErrorLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ErrorLogRepository extends JpaRepository<ErrorLog, Long> {
    Page<ErrorLog> findBySeverity(String severity, Pageable pageable);
    
    @Query("SELECT e FROM ErrorLog e WHERE e.title LIKE %:keyword% OR e.errorMessage LIKE %:keyword% OR e.solution LIKE %:keyword%")
    Page<ErrorLog> search(@Param("keyword") String keyword, Pageable pageable);
    
    List<ErrorLog> findTop10ByOrderByCreatedAtDesc();
    
    @Query("SELECT e.severity, COUNT(e) FROM ErrorLog e GROUP BY e.severity")
    List<Object[]> countBySeverity();
    
    long countBySeverity(String severity);
}

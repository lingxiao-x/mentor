package com.lingxiao.mentor.service;

import com.lingxiao.mentor.entity.ErrorLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface ErrorLogService {
    Page<ErrorLog> findAll(Pageable pageable);
    Page<ErrorLog> findBySeverity(String severity, Pageable pageable);
    Page<ErrorLog> search(String keyword, Pageable pageable);
    Optional<ErrorLog> findById(Long id);
    List<ErrorLog> findRecent(int count);
    ErrorLog save(ErrorLog errorLog);
    ErrorLog update(Long id, ErrorLog errorLog);
    void deleteById(Long id);
    long count();
    Map<String, Long> countBySeverity();
    ErrorLog solve(Long id);
}

package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.repository.CategoryRepository;
import com.lingxiao.mentor.repository.ErrorLogRepository;
import com.lingxiao.mentor.repository.NoteRepository;
import com.lingxiao.mentor.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final NoteRepository noteRepository;
    private final ErrorLogRepository errorLogRepository;
    private final CategoryRepository categoryRepository;

    @Override
    public long getNoteCount() {
        return noteRepository.count();
    }

    @Override
    public long getPublishedCount() {
        return noteRepository.countByStatus("PUBLISHED");
    }

    @Override
    public long getDraftCount() {
        return noteRepository.countByStatus("DRAFT");
    }

    @Override
    public long getErrorLogCount() {
        return errorLogRepository.count();
    }

    @Override
    public long getSolvedErrorCount() {
        return errorLogRepository.findAll().stream()
            .filter(e -> e.getSolution() != null && !e.getSolution().isBlank())
            .count();
    }

    @Override
    public long getUnsolvedErrorCount() {
        return errorLogRepository.findAll().stream()
            .filter(e -> e.getSolution() == null || e.getSolution().isBlank())
            .count();
    }

    @Override
    public List<Map<String, Object>> getCategoryStats() {
        List<Object[]> results = categoryRepository.findAll().stream()
            .map(c -> new Object[]{c.getName(), c.getNotes().size()})
            .toList();
        List<Map<String, Object>> stats = new ArrayList<>();
        for (Object[] row : results) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("name", row[0]);
            map.put("count", row[1]);
            stats.add(map);
        }
        return stats;
    }

    @Override
    public List<Map<String, Object>> getTagStats() {
        return List.of();
    }

    @Override
    public List<Map<String, Object>> getSeverityStats() {
        List<Object[]> results = errorLogRepository.countBySeverity();
        List<Map<String, Object>> stats = new ArrayList<>();
        for (Object[] row : results) {
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("severity", row[0]);
            map.put("count", row[1]);
            stats.add(map);
        }
        return stats;
    }
}

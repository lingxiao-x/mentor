package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.repository.DashboardRepository;
import com.lingxiao.mentor.repository.ErrorLogRepository;
import com.lingxiao.mentor.repository.NoteRepository;
import com.lingxiao.mentor.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final NoteRepository noteRepository;
    private final ErrorLogRepository errorLogRepository;
    /** 使用 DashboardRepository 的聚合查询，避免 N+1 问题 */
    private final DashboardRepository dashboardRepository;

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

    /**
     * 使用数据库聚合查询替代全表加载 + 内存过滤
     */
    @Override
    public long getSolvedErrorCount() {
        return errorLogRepository.countSolved();
    }

    /**
     * 使用数据库聚合查询替代全表加载 + 内存过滤
     */
    @Override
    public long getUnsolvedErrorCount() {
        return errorLogRepository.countUnsolved();
    }

    /**
     * 使用 DashboardRepository 的 JPQL 聚合查询，避免遍历 category.notes 的 N+1 懒加载问题
     */
    @Override
    @Cacheable(value = "dashboardStats")
    public List<Map<String, Object>> getCategoryStats() {
        List<Object[]> results = dashboardRepository.countNotesByCategory();
        List<Map<String, Object>> stats = new ArrayList<>(results.size());
        for (Object[] row : results) {
            Map<String, Object> map = new LinkedHashMap<>(4);
            map.put("name", row[0]);
            map.put("count", row[1]);
            stats.add(map);
        }
        return stats;
    }

    /**
     * 使用 DashboardRepository 聚合查询，填补此前空实现
     */
    @Override
    @Cacheable(value = "dashboardStats")
    public List<Map<String, Object>> getTagStats() {
        List<Object[]> results = dashboardRepository.countNotesByTag();
        List<Map<String, Object>> stats = new ArrayList<>(results.size());
        for (Object[] row : results) {
            Map<String, Object> map = new LinkedHashMap<>(4);
            map.put("name", row[0]);
            map.put("count", row[1]);
            stats.add(map);
        }
        return stats;
    }

    @Override
    @Cacheable(value = "dashboardStats")
    public List<Map<String, Object>> getSeverityStats() {
        List<Object[]> results = errorLogRepository.countBySeverity();
        List<Map<String, Object>> stats = new ArrayList<>(results.size());
        for (Object[] row : results) {
            Map<String, Object> map = new LinkedHashMap<>(4);
            map.put("severity", row[0]);
            map.put("count", row[1]);
            stats.add(map);
        }
        return stats;
    }
}

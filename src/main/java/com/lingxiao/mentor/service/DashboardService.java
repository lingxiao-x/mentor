package com.lingxiao.mentor.service;

import java.util.List;
import java.util.Map;

public interface DashboardService {
    long getNoteCount();
    long getPublishedCount();
    long getDraftCount();
    long getErrorLogCount();
    long getSolvedErrorCount();
    long getUnsolvedErrorCount();
    List<Map<String, Object>> getCategoryStats();
    List<Map<String, Object>> getTagStats();
    List<Map<String, Object>> getSeverityStats();
}

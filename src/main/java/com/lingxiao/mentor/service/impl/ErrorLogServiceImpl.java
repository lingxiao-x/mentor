package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.repository.ErrorLogRepository;
import com.lingxiao.mentor.repository.NoteRepository;
import com.lingxiao.mentor.service.ErrorLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ErrorLogServiceImpl implements ErrorLogService {

    private final ErrorLogRepository errorLogRepository;
    private final NoteRepository noteRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<ErrorLog> findAll(Pageable pageable) {
        return errorLogRepository.findAll(pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ErrorLog> findBySeverity(String severity, Pageable pageable) {
        return errorLogRepository.findBySeverity(severity, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ErrorLog> search(String keyword, Pageable pageable) {
        String kw = StringUtils.hasText(keyword) ? keyword.trim() : "";
        return errorLogRepository.search(kw, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ErrorLog> findById(Long id) {
        return errorLogRepository.findById(id);
    }

    /**
     * 使用 Pageable 动态查询指定数量，避免查 Top10 再截断浪费 IO
     */
    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "errorRecent", key = "#count")
    public List<ErrorLog> findRecent(int count) {
        if (count <= 0) {
            return List.of();
        }
        return errorLogRepository.findRecent(PageRequest.of(0, count));
    }

    @Override
    @CacheEvict(value = {"errorRecent", "dashboardStats"}, allEntries = true)
    public ErrorLog save(ErrorLog errorLog) {
        if (errorLog.getNote() != null && errorLog.getNote().getId() != null) {
            Optional<Note> note = noteRepository.findById(errorLog.getNote().getId());
            note.ifPresent(errorLog::setNote);
        } else {
            errorLog.setNote(null);
        }
        return errorLogRepository.save(errorLog);
    }

    @Override
    @CacheEvict(value = {"errorRecent", "dashboardStats"}, allEntries = true)
    public ErrorLog update(Long id, ErrorLog errorLog) {
        return errorLogRepository.findById(id)
            .map(existing -> {
                existing.setTitle(errorLog.getTitle());
                existing.setErrorMessage(errorLog.getErrorMessage());
                existing.setDescription(errorLog.getDescription());
                existing.setSolution(errorLog.getSolution());
                existing.setSeverity(errorLog.getSeverity());
                if (errorLog.getNote() != null && errorLog.getNote().getId() != null) {
                    noteRepository.findById(errorLog.getNote().getId()).ifPresent(existing::setNote);
                } else {
                    existing.setNote(null);
                }
                return errorLogRepository.save(existing);
            })
            .orElseThrow(() -> new IllegalArgumentException("踩坑记录不存在: id=" + id));
    }

    @Override
    @CacheEvict(value = {"errorRecent", "dashboardStats"}, allEntries = true)
    public void deleteById(Long id) {
        errorLogRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return errorLogRepository.count();
    }

    @Override
    @Transactional(readOnly = true)
    public Map<String, Long> countBySeverity() {
        List<Object[]> results = errorLogRepository.countBySeverity();
        Map<String, Long> map = new HashMap<>(results.size());
        for (Object[] row : results) {
            map.put((String) row[0], (Long) row[1]);
        }
        return map;
    }

    @Override
    @CacheEvict(value = {"errorRecent", "dashboardStats"}, allEntries = true)
    public ErrorLog solve(Long id) {
        return errorLogRepository.findById(id)
            .map(log -> {
                if (log.getSolution() == null || log.getSolution().isBlank()) {
                    log.setSolution("（已解决，待补充解决方案）");
                }
                return errorLogRepository.save(log);
            })
            .orElseThrow(() -> new IllegalArgumentException("踩坑记录不存在: id=" + id));
    }
}

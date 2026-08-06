package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.repository.ErrorLogRepository;
import com.lingxiao.mentor.repository.NoteRepository;
import com.lingxiao.mentor.service.ErrorLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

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

    @Override
    @Transactional(readOnly = true)
    public List<ErrorLog> findRecent(int count) {
        return errorLogRepository.findTop10ByOrderByCreatedAtDesc().stream().limit(count).collect(Collectors.toList());
    }

    @Override
    public ErrorLog save(ErrorLog errorLog) {
        if (errorLog.getNote() != null && errorLog.getNote().getId() != null) {
            noteRepository.findById(errorLog.getNote().getId()).ifPresent(errorLog::setNote);
        }
        return errorLogRepository.save(errorLog);
    }

    @Override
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
        Map<String, Long> map = new HashMap<>();
        for (Object[] row : results) {
            map.put((String) row[0], (Long) row[1]);
        }
        return map;
    }

    @Override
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

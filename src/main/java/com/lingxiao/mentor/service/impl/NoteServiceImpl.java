package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.repository.CategoryRepository;
import com.lingxiao.mentor.repository.NoteRepository;
import com.lingxiao.mentor.repository.TagRepository;
import com.lingxiao.mentor.service.NoteService;
import com.lingxiao.mentor.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;
    private final CategoryRepository categoryRepository;
    private final TagRepository tagRepository;
    private final TagService tagService;

    @Override
    @Transactional(readOnly = true)
    public Page<Note> findAll(Pageable pageable) {
        return noteRepository.findAll(pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Note> findByStatus(String status, Pageable pageable) {
        return noteRepository.findByStatus(status, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Note> findByCategory(Long categoryId, Pageable pageable) {
        return noteRepository.findByCategoryId(categoryId, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Note> findByCategoryAndStatus(Long categoryId, String status, Pageable pageable) {
        return noteRepository.findByCategoryIdAndStatus(categoryId, status, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Note> search(String keyword, Pageable pageable) {
        String kw = StringUtils.hasText(keyword) ? keyword.trim() : "";
        return noteRepository.search(kw, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<Note> findByTag(String tagName, Pageable pageable) {
        return noteRepository.findByTagName(tagName, pageable);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Note> findById(Long id) {
        return noteRepository.findById(id);
    }

    /**
     * 使用 Pageable 动态查询指定数量，避免查 Top10 再截断浪费 IO
     */
    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "noteRecent", key = "#count")
    public List<Note> findRecent(int count) {
        if (count <= 0) {
            return List.of();
        }
        return noteRepository.findRecent(PageRequest.of(0, count));
    }

    @Override
    @CacheEvict(value = {"noteRecent", "dashboardStats"}, allEntries = true)
    public Note save(Note note) {
        if (note.getCategory() != null && note.getCategory().getId() != null) {
            Optional<Category> category = categoryRepository.findById(note.getCategory().getId());
            category.ifPresent(note::setCategory);
        } else {
            note.setCategory(null);
        }
        if (note.getTags() != null) {
            List<Tag> managedTags = note.getTags().stream()
                .map(t -> t.getId() != null
                    ? tagRepository.findById(t.getId()).orElseGet(() -> {
                        // id 不存在但有 name，则按 name 查找或新建
                        if (StringUtils.hasText(t.getName())) {
                            return tagService.getOrCreate(t.getName().trim());
                        }
                        return null;
                    })
                    : tagService.getOrCreate(StringUtils.hasText(t.getName()) ? t.getName().trim() : ""))
                .filter(java.util.Objects::nonNull)
                .collect(Collectors.toList());
            note.setTags(managedTags);
        }
        return noteRepository.save(note);
    }

    @Override
    @CacheEvict(value = {"noteRecent", "dashboardStats"}, allEntries = true)
    public Note update(Long id, Note note) {
        return noteRepository.findById(id)
            .map(existing -> {
                existing.setTitle(note.getTitle());
                existing.setSummary(note.getSummary());
                existing.setContent(note.getContent());
                existing.setDifficulty(note.getDifficulty());
                existing.setStatus(note.getStatus());
                if (note.getCategory() != null && note.getCategory().getId() != null) {
                    categoryRepository.findById(note.getCategory().getId()).ifPresent(existing::setCategory);
                } else {
                    existing.setCategory(null);
                }
                if (note.getTags() != null) {
                    List<Tag> managedTags = note.getTags().stream()
                        .map(t -> t.getId() != null
                            ? tagRepository.findById(t.getId()).orElse(t)
                            : tagService.getOrCreate(t.getName()))
                        .collect(Collectors.toList());
                    existing.setTags(managedTags);
                }
                return noteRepository.save(existing);
            })
            .orElseThrow(() -> new IllegalArgumentException("笔记不存在: id=" + id));
    }

    @Override
    @CacheEvict(value = {"noteRecent", "dashboardStats"}, allEntries = true)
    public void deleteById(Long id) {
        noteRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return noteRepository.count();
    }

    @Override
    @Transactional(readOnly = true)
    public long countByStatus(String status) {
        return noteRepository.countByStatus(status);
    }

    @Override
    @CacheEvict(value = {"noteRecent", "dashboardStats"}, allEntries = true)
    public Note publish(Long id) {
        return noteRepository.findById(id)
            .map(note -> {
                note.setStatus(Note.STATUS_PUBLISHED);
                return noteRepository.save(note);
            })
            .orElseThrow(() -> new IllegalArgumentException("笔记不存在: id=" + id));
    }

    @Override
    @CacheEvict(value = {"noteRecent", "dashboardStats"}, allEntries = true)
    public Note archive(Long id) {
        return noteRepository.findById(id)
            .map(note -> {
                note.setStatus(Note.STATUS_ARCHIVED);
                return noteRepository.save(note);
            })
            .orElseThrow(() -> new IllegalArgumentException("笔记不存在: id=" + id));
    }
}

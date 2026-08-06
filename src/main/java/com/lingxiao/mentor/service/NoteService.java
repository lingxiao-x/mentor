package com.lingxiao.mentor.service;

import com.lingxiao.mentor.entity.Note;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Optional;

public interface NoteService {
    Page<Note> findAll(Pageable pageable);
    Page<Note> findByStatus(String status, Pageable pageable);
    Page<Note> findByCategory(Long categoryId, Pageable pageable);
    Page<Note> findByCategoryAndStatus(Long categoryId, String status, Pageable pageable);
    Page<Note> search(String keyword, Pageable pageable);
    Page<Note> findByTag(String tagName, Pageable pageable);
    Optional<Note> findById(Long id);
    List<Note> findRecent(int count);
    Note save(Note note);
    Note update(Long id, Note note);
    void deleteById(Long id);
    long count();
    long countByStatus(String status);
    Note publish(Long id);
    Note archive(Long id);
}

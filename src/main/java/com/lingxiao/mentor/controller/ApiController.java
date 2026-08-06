package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ApiController {
    
    private final NoteService noteService;
    private final ErrorLogService errorLogService;
    private final CategoryService categoryService;
    private final TagService tagService;
    private final DashboardService dashboardService;
    
    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("noteCount", dashboardService.getNoteCount());
        data.put("publishedCount", dashboardService.getPublishedCount());
        data.put("draftCount", dashboardService.getDraftCount());
        data.put("errorLogCount", dashboardService.getErrorLogCount());
        data.put("solvedErrorCount", dashboardService.getSolvedErrorCount());
        data.put("unsolvedErrorCount", dashboardService.getUnsolvedErrorCount());
        data.put("categoryStats", dashboardService.getCategoryStats());
        data.put("severityStats", dashboardService.getSeverityStats());
        return data;
    }
    
    @GetMapping("/notes")
    public Page<Note> listNotes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        if (keyword != null && !keyword.isBlank()) {
            return noteService.search(keyword, pageable);
        }
        return noteService.findAll(pageable);
    }
    
    @GetMapping("/notes/{id}")
    public ResponseEntity<Note> getNote(@PathVariable Long id) {
        return noteService.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/notes")
    public Note createNote(@RequestBody Note note) {
        return noteService.save(note);
    }
    
    @PutMapping("/notes/{id}")
    public ResponseEntity<Note> updateNote(@PathVariable Long id, @RequestBody Note note) {
        return ResponseEntity.ok(noteService.update(id, note));
    }
    
    @DeleteMapping("/notes/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        noteService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/errors")
    public Page<ErrorLog> listErrors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String severity) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        if (severity != null && !severity.isBlank()) {
            return errorLogService.findBySeverity(severity, pageable);
        }
        return errorLogService.findAll(pageable);
    }
    
    @GetMapping("/categories")
    public List<Category> listCategories() {
        return categoryService.findAll();
    }
    
    @GetMapping("/tags")
    public List<Tag> listTags() {
        return tagService.findAll();
    }
}
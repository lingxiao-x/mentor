package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.dto.ApiResponse;
import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.service.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

    /** 仪表盘统计：使用 HashMap 可保证灵活返回结构，不做额外包装开销 */
    @GetMapping("/dashboard")
    public ApiResponse<Map<String, Object>> dashboard() {
        java.util.HashMap<String, Object> data = new java.util.HashMap<>();
        data.put("noteCount", dashboardService.getNoteCount());
        data.put("publishedCount", dashboardService.getPublishedCount());
        data.put("draftCount", dashboardService.getDraftCount());
        data.put("errorLogCount", dashboardService.getErrorLogCount());
        data.put("solvedErrorCount", dashboardService.getSolvedErrorCount());
        data.put("unsolvedErrorCount", dashboardService.getUnsolvedErrorCount());
        data.put("categoryStats", dashboardService.getCategoryStats());
        data.put("tagStats", dashboardService.getTagStats());
        data.put("severityStats", dashboardService.getSeverityStats());
        return ApiResponse.ok(data);
    }

    @GetMapping("/notes")
    public ApiResponse<Page<Note>> listNotes(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword) {
        // 防止超大分页，做一次兜底限制
        int safeSize = Math.min(Math.max(size, 1), 100);
        int safePage = Math.max(page, 0);
        PageRequest pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Note> result;
        if (keyword != null && !keyword.isBlank()) {
            result = noteService.search(keyword, pageable);
        } else {
            result = noteService.findAll(pageable);
        }
        return ApiResponse.ok(result);
    }

    @GetMapping("/notes/{id}")
    public ResponseEntity<ApiResponse<Note>> getNote(@PathVariable Long id) {
        return noteService.findById(id)
                .map(note -> ResponseEntity.ok(ApiResponse.ok(note)))
                .orElse(ResponseEntity.status(404).body(ApiResponse.notFound("笔记不存在: id=" + id)));
    }

    @PostMapping("/notes")
    public ApiResponse<Note> createNote(@Valid @RequestBody Note note) {
        return ApiResponse.ok("笔记创建成功", noteService.save(note));
    }

    @PutMapping("/notes/{id}")
    public ApiResponse<Note> updateNote(@PathVariable Long id, @Valid @RequestBody Note note) {
        return ApiResponse.ok("笔记更新成功", noteService.update(id, note));
    }

    @DeleteMapping("/notes/{id}")
    public ApiResponse<Void> deleteNote(@PathVariable Long id) {
        noteService.deleteById(id);
        return ApiResponse.ok("笔记已删除", null);
    }

    @PostMapping("/notes/{id}/publish")
    public ApiResponse<Note> publishNote(@PathVariable Long id) {
        return ApiResponse.ok("已发布", noteService.publish(id));
    }

    @PostMapping("/notes/{id}/archive")
    public ApiResponse<Note> archiveNote(@PathVariable Long id) {
        return ApiResponse.ok("已归档", noteService.archive(id));
    }

    @GetMapping("/errors")
    public ApiResponse<Page<ErrorLog>> listErrors(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String severity,
            @RequestParam(required = false) String keyword) {
        int safeSize = Math.min(Math.max(size, 1), 100);
        int safePage = Math.max(page, 0);
        PageRequest pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<ErrorLog> result;
        if (keyword != null && !keyword.isBlank()) {
            result = errorLogService.search(keyword, pageable);
        } else if (severity != null && !severity.isBlank()) {
            result = errorLogService.findBySeverity(severity, pageable);
        } else {
            result = errorLogService.findAll(pageable);
        }
        return ApiResponse.ok(result);
    }

    @GetMapping("/errors/{id}")
    public ResponseEntity<ApiResponse<ErrorLog>> getError(@PathVariable Long id) {
        return errorLogService.findById(id)
                .map(err -> ResponseEntity.ok(ApiResponse.ok(err)))
                .orElse(ResponseEntity.status(404).body(ApiResponse.notFound("踩坑记录不存在: id=" + id)));
    }

    @PostMapping("/errors")
    public ApiResponse<ErrorLog> createError(@Valid @RequestBody ErrorLog errorLog) {
        return ApiResponse.ok("踩坑记录已保存", errorLogService.save(errorLog));
    }

    @PutMapping("/errors/{id}")
    public ApiResponse<ErrorLog> updateError(@PathVariable Long id, @Valid @RequestBody ErrorLog errorLog) {
        return ApiResponse.ok("踩坑记录已更新", errorLogService.update(id, errorLog));
    }

    @DeleteMapping("/errors/{id}")
    public ApiResponse<Void> deleteError(@PathVariable Long id) {
        errorLogService.deleteById(id);
        return ApiResponse.ok("踩坑记录已删除", null);
    }

    @PostMapping("/errors/{id}/solve")
    public ApiResponse<ErrorLog> solveError(@PathVariable Long id) {
        return ApiResponse.ok("已标记为已解决", errorLogService.solve(id));
    }

    @GetMapping("/categories")
    public ApiResponse<List<Category>> listCategories() {
        return ApiResponse.ok(categoryService.findAll());
    }

    @PostMapping("/categories")
    public ApiResponse<Category> createCategory(@Valid @RequestBody Category category) {
        return ApiResponse.ok("分类已创建", categoryService.save(category));
    }

    @PutMapping("/categories/{id}")
    public ApiResponse<Category> updateCategory(@PathVariable Long id, @Valid @RequestBody Category category) {
        return ApiResponse.ok("分类已更新", categoryService.update(id, category));
    }

    @DeleteMapping("/categories/{id}")
    public ApiResponse<Void> deleteCategory(@PathVariable Long id) {
        categoryService.deleteById(id);
        return ApiResponse.ok("分类已删除", null);
    }

    @GetMapping("/tags")
    public ApiResponse<List<Tag>> listTags() {
        return ApiResponse.ok(tagService.findAll());
    }

    @PostMapping("/tags")
    public ApiResponse<Tag> createTag(@Valid @RequestBody Tag tag) {
        return ApiResponse.ok("标签已创建", tagService.getOrCreate(tag.getName()));
    }

    @DeleteMapping("/tags/{id}")
    public ApiResponse<Void> deleteTag(@PathVariable Long id) {
        tagService.deleteById(id);
        return ApiResponse.ok("标签已删除", null);
    }
}
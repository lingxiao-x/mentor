package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.service.DashboardService;
import com.lingxiao.mentor.service.ErrorLogService;
import com.lingxiao.mentor.service.NoteService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/errors")
@RequiredArgsConstructor
public class ErrorLogController {

    private final ErrorLogService errorLogService;
    private final NoteService noteService;
    private final DashboardService dashboardService;

    private static final String[] SEVERITY_LEVELS = {"LOW", "MEDIUM", "HIGH", "CRITICAL"};

    @GetMapping
    public String list(@RequestParam(defaultValue = "0") int page,
                       @RequestParam(defaultValue = "10") int size,
                       @RequestParam(required = false) String severity,
                       @RequestParam(required = false) String keyword,
                       Model model) {
        int safeSize = Math.min(Math.max(size, 1), 100);
        int safePage = Math.max(page, 0);
        PageRequest pageable = PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<ErrorLog> errorLogs;
        if (keyword != null && !keyword.isBlank()) {
            errorLogs = errorLogService.search(keyword, pageable);
        } else if (severity != null && !severity.isBlank()) {
            errorLogs = errorLogService.findBySeverity(severity, pageable);
        } else {
            errorLogs = errorLogService.findAll(pageable);
        }
        model.addAttribute("errorLogs", errorLogs);
        model.addAttribute("keyword", keyword);
        model.addAttribute("severity", severity);
        model.addAttribute("severityLevels", SEVERITY_LEVELS);
        model.addAttribute("severityStats", dashboardService.getSeverityStats());
        return "errors/list";
    }

    /**
     * 踩坑详情页：展示完整的错误信息、问题描述、解决方案（全量 Markdown 渲染）
     */
    @GetMapping("/{id}")
    public String detail(@PathVariable Long id, Model model, RedirectAttributes redirectAttrs) {
        return errorLogService.findById(id)
                .map(err -> {
                    model.addAttribute("errorLog", err);
                    model.addAttribute("severityLevels", SEVERITY_LEVELS);
                    return "errors/view";
                })
                .orElseGet(() -> {
                    redirectAttrs.addFlashAttribute("error", "踩坑记录不存在: id=" + id);
                    return "redirect:/errors";
                });
    }

    @GetMapping("/new")
    public String createForm(Model model) {
        if (!model.containsAttribute("errorLog")) {
            model.addAttribute("errorLog", ErrorLog.builder().severity(ErrorLog.SEVERITY_MEDIUM).build());
        }
        model.addAttribute("severityLevels", SEVERITY_LEVELS);
        model.addAttribute("allNotes", noteService.findAll(PageRequest.of(0, 500, Sort.by("title"))).getContent());
        return "errors/form";
    }

    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model, RedirectAttributes redirectAttrs) {
        return errorLogService.findById(id)
                .map(err -> {
                    model.addAttribute("errorLog", err);
                    model.addAttribute("severityLevels", SEVERITY_LEVELS);
                    model.addAttribute("allNotes", noteService.findAll(PageRequest.of(0, 500, Sort.by("title"))).getContent());
                    return "errors/form";
                })
                .orElseGet(() -> {
                    redirectAttrs.addFlashAttribute("error", "踩坑记录不存在: id=" + id);
                    return "redirect:/errors";
                });
    }

    @PostMapping
    public String save(ErrorLog errorLog,
                       @RequestParam(name = "noteId", required = false) Long noteId,
                       RedirectAttributes redirectAttrs) {
        bindNote(errorLog, noteId);
        try {
            errorLogService.save(errorLog);
            redirectAttrs.addFlashAttribute("success", "踩坑记录已保存");
        } catch (IllegalArgumentException ex) {
            redirectAttrs.addFlashAttribute("error", ex.getMessage());
            return "redirect:/errors/new";
        }
        return "redirect:/errors/" + errorLog.getId();
    }

    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         ErrorLog errorLog,
                         @RequestParam(name = "noteId", required = false) Long noteId,
                         RedirectAttributes redirectAttrs) {
        bindNote(errorLog, noteId);
        try {
            errorLogService.update(id, errorLog);
            redirectAttrs.addFlashAttribute("success", "踩坑记录已更新");
        } catch (IllegalArgumentException ex) {
            redirectAttrs.addFlashAttribute("error", ex.getMessage());
        }
        return "redirect:/errors/" + id;
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        errorLogService.deleteById(id);
        redirectAttrs.addFlashAttribute("success", "踩坑记录已删除");
        return "redirect:/errors";
    }

    @PostMapping("/{id}/solve")
    public String solve(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        try {
            errorLogService.solve(id);
            redirectAttrs.addFlashAttribute("success", "已标记为已解决");
        } catch (IllegalArgumentException ex) {
            redirectAttrs.addFlashAttribute("error", ex.getMessage());
        }
        return "redirect:/errors/" + id;
    }

    private void bindNote(ErrorLog errorLog, Long noteId) {
        if (noteId != null) {
            errorLog.setNote(noteService.findById(noteId).orElse(null));
        } else {
            errorLog.setNote(null);
        }
    }
}

package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.ErrorLog;
import com.lingxiao.mentor.entity.Note;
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
    
    @GetMapping
    public String list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String severity,
            Model model) {
        
        Page<ErrorLog> errorLogs;
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        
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
        model.addAttribute("severityLevels", new String[]{"LOW", "MEDIUM", "HIGH", "CRITICAL"});
        model.addAttribute("severityStats", errorLogService.countBySeverity());
        return "errors/list";
    }
    
    @GetMapping("/new")
    public String newErrorLog(Model model) {
        model.addAttribute("errorLog", ErrorLog.builder().severity(ErrorLog.SEVERITY_MEDIUM).build());
        model.addAttribute("allNotes", noteService.findAll(PageRequest.of(0, 100)).getContent());
        model.addAttribute("severityLevels", new String[]{"LOW", "MEDIUM", "HIGH", "CRITICAL"});
        return "errors/form";
    }
    
    @GetMapping("/{id}/edit")
    public String edit(@PathVariable Long id, Model model) {
        return errorLogService.findById(id)
            .map(errorLog -> {
                model.addAttribute("errorLog", errorLog);
                model.addAttribute("allNotes", noteService.findAll(PageRequest.of(0, 100)).getContent());
                model.addAttribute("severityLevels", new String[]{"LOW", "MEDIUM", "HIGH", "CRITICAL"});
                return "errors/form";
            })
            .orElse("redirect:/errors");
    }
    
    @PostMapping
    public String save(ErrorLog errorLog,
                       @RequestParam(required = false) Long noteId,
                       RedirectAttributes redirectAttrs) {
        if (noteId != null) {
            noteService.findById(noteId).ifPresent(errorLog::setNote);
        }
        ErrorLog saved = errorLogService.save(errorLog);
        redirectAttrs.addFlashAttribute("success", "记录已保存");
        return "redirect:/errors";
    }
    
    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        errorLogService.deleteById(id);
        redirectAttrs.addFlashAttribute("success", "记录已删除");
        return "redirect:/errors";
    }
    
    @PostMapping("/{id}/solve")
    public String solve(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        errorLogService.solve(id);
        redirectAttrs.addFlashAttribute("success", "已标记为解决");
        return "redirect:/errors";
    }
}
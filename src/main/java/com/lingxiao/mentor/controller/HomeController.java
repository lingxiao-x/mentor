package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.service.CategoryService;
import com.lingxiao.mentor.service.DashboardService;
import com.lingxiao.mentor.service.ErrorLogService;
import com.lingxiao.mentor.service.NoteService;
import com.lingxiao.mentor.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
@RequiredArgsConstructor
public class HomeController {

    private final DashboardService dashboardService;
    private final NoteService noteService;
    private final ErrorLogService errorLogService;
    private final CategoryService categoryService;
    private final TagService tagService;

    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("noteCount", dashboardService.getNoteCount());
        model.addAttribute("publishedCount", dashboardService.getPublishedCount());
        model.addAttribute("draftCount", dashboardService.getDraftCount());
        model.addAttribute("errorLogCount", dashboardService.getErrorLogCount());
        model.addAttribute("solvedErrorCount", dashboardService.getSolvedErrorCount());
        model.addAttribute("unsolvedErrorCount", dashboardService.getUnsolvedErrorCount());
        model.addAttribute("recentNotes", noteService.findRecent(5));
        model.addAttribute("recentErrors", errorLogService.findRecent(5));
        model.addAttribute("categories", categoryService.findAll());
        model.addAttribute("categoryStats", dashboardService.getCategoryStats());
        model.addAttribute("tagStats", dashboardService.getTagStats());
        model.addAttribute("severityStats", dashboardService.getSeverityStats());
        model.addAttribute("tagCount", tagService.findAll().size());
        model.addAttribute("categoryCount", categoryService.count());
        return "index";
    }

    @GetMapping("/about")
    public String about(Model model) {
        model.addAttribute("noteCount", dashboardService.getNoteCount());
        model.addAttribute("categoryCount", categoryService.count());
        model.addAttribute("tagCount", tagService.findAll().size());
        model.addAttribute("errorLogCount", dashboardService.getErrorLogCount());
        return "about";
    }
}
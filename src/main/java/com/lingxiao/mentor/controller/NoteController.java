package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.entity.Note;
import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.service.CategoryService;
import com.lingxiao.mentor.service.NoteService;
import com.lingxiao.mentor.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;
import java.util.List;
import java.util.Optional;

@Controller
@RequestMapping("/notes")
@RequiredArgsConstructor
public class NoteController {
    
    private final NoteService noteService;
    private final CategoryService categoryService;
    private final TagService tagService;
    
    @GetMapping
    public String list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String tag,
            Model model) {
        
        Page<Note> notes;
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        
        if (keyword != null && !keyword.isBlank()) {
            notes = noteService.search(keyword, pageable);
        } else if (tag != null && !tag.isBlank()) {
            notes = noteService.findByTag(tag, pageable);
        } else if (categoryId != null && categoryId > 0 && status != null && !status.isBlank()) {
            notes = noteService.findByCategoryAndStatus(categoryId, status, pageable);
        } else if (categoryId != null && categoryId > 0) {
            notes = noteService.findByCategory(categoryId, pageable);
        } else if (status != null && !status.isBlank()) {
            notes = noteService.findByStatus(status, pageable);
        } else {
            notes = noteService.findAll(pageable);
        }
        
        model.addAttribute("notes", notes);
        model.addAttribute("keyword", keyword);
        model.addAttribute("categoryId", categoryId);
        model.addAttribute("status", status);
        model.addAttribute("tag", tag);
        model.addAttribute("categories", categoryService.findAll());
        model.addAttribute("allTags", tagService.findAll());
        return "notes/list";
    }
    
    @GetMapping("/{id}")
    public String view(@PathVariable Long id, Model model) {
        return noteService.findById(id)
            .map(note -> {
                model.addAttribute("note", note);
                model.addAttribute("errors", note.getErrorLogs());
                return "notes/view";
            })
            .orElse("redirect:/notes");
    }
    
    @GetMapping("/new")
    public String newNote(Model model) {
        model.addAttribute("note", Note.builder().status(Note.STATUS_DRAFT).build());
        model.addAttribute("categories", categoryService.findAll());
        model.addAttribute("allTags", tagService.findAll());
        model.addAttribute("difficultyLevels", new int[]{1, 2, 3, 4, 5});
        return "notes/form";
    }
    
    @GetMapping("/{id}/edit")
    public String edit(@PathVariable Long id, Model model) {
        return noteService.findById(id)
            .map(note -> {
                model.addAttribute("note", note);
                model.addAttribute("categories", categoryService.findAll());
                model.addAttribute("allTags", tagService.findAll());
                model.addAttribute("difficultyLevels", new int[]{1, 2, 3, 4, 5});
                return "notes/form";
            })
            .orElse("redirect:/notes");
    }
    
    @PostMapping
    public String save(Note note, 
                       @RequestParam(required = false) List<Long> tagIds,
                       @RequestParam(required = false) Long categoryId,
                       RedirectAttributes redirectAttrs) {
        if (categoryId != null) {
            categoryService.findById(categoryId).ifPresent(note::setCategory);
        }
        if (tagIds != null && !tagIds.isEmpty()) {
            List<Tag> tags = tagIds.stream()
                .map(tagService::findById)
                .filter(Optional::isPresent)
                .map(Optional::get)
                .toList();
            note.setTags(tags);
        } else {
            note.setTags(List.of());
        }
        Note saved = noteService.save(note);
        redirectAttrs.addFlashAttribute("success", "笔记已保存");
        return "redirect:/notes/" + saved.getId();
    }
    
    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        noteService.deleteById(id);
        redirectAttrs.addFlashAttribute("success", "笔记已删除");
        return "redirect:/notes";
    }
    
    @PostMapping("/{id}/publish")
    public String publish(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        noteService.publish(id);
        redirectAttrs.addFlashAttribute("success", "笔记已发布");
        return "redirect:/notes/" + id;
    }
    
    @PostMapping("/{id}/archive")
    public String archive(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        noteService.archive(id);
        redirectAttrs.addFlashAttribute("success", "笔记已归档");
        return "redirect:/notes/" + id;
    }
}
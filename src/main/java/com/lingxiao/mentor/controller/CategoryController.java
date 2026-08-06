package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/categories")
@RequiredArgsConstructor
public class CategoryController {
    
    private final CategoryService categoryService;
    
    @GetMapping
    public String list(Model model) {
        model.addAttribute("categories", categoryService.findAll());
        return "categories/list";
    }
    
    @PostMapping
    public String save(Category category, RedirectAttributes redirectAttrs) {
        categoryService.save(category);
        redirectAttrs.addFlashAttribute("success", "分类已保存");
        return "redirect:/categories";
    }
    
    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        categoryService.deleteById(id);
        redirectAttrs.addFlashAttribute("success", "分类已删除");
        return "redirect:/categories";
    }
}
package com.lingxiao.mentor.controller;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.service.CategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @GetMapping
    public String list(Model model) {
        if (!model.containsAttribute("category")) {
            model.addAttribute("category", Category.builder().build());
        }
        model.addAttribute("categories", categoryService.findAll());
        model.addAttribute("categoryCount", categoryService.count());
        return "categories/list";
    }

    /**
     * 新建分类：表单提交走 POST /categories，复用此页面内的创建表单
     */
    @PostMapping
    public String save(@Valid Category category,
                       BindingResult bindingResult,
                       RedirectAttributes redirectAttrs) {
        if (bindingResult.hasErrors()) {
            String msg = bindingResult.getFieldErrors().stream()
                    .findFirst()
                    .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
                    .orElse("参数校验失败");
            redirectAttrs.addFlashAttribute("error", msg);
            redirectAttrs.addFlashAttribute("category", category);
            return "redirect:/categories";
        }
        try {
            categoryService.save(category);
            redirectAttrs.addFlashAttribute("success", "分类已保存");
        } catch (IllegalArgumentException ex) {
            redirectAttrs.addFlashAttribute("error", ex.getMessage());
            redirectAttrs.addFlashAttribute("category", category);
        }
        return "redirect:/categories";
    }

    /**
     * 更新分类：POST /categories/{id}
     */
    @PostMapping("/{id}")
    public String update(@PathVariable Long id,
                         @Valid Category category,
                         BindingResult bindingResult,
                         RedirectAttributes redirectAttrs) {
        if (bindingResult.hasErrors()) {
            String msg = bindingResult.getFieldErrors().stream()
                    .findFirst()
                    .map(fe -> fe.getField() + ": " + fe.getDefaultMessage())
                    .orElse("参数校验失败");
            redirectAttrs.addFlashAttribute("error", msg);
            return "redirect:/categories";
        }
        try {
            categoryService.update(id, category);
            redirectAttrs.addFlashAttribute("success", "分类已更新");
        } catch (IllegalArgumentException ex) {
            redirectAttrs.addFlashAttribute("error", ex.getMessage());
        }
        return "redirect:/categories";
    }

    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttrs) {
        categoryService.deleteById(id);
        redirectAttrs.addFlashAttribute("success", "分类已删除");
        return "redirect:/categories";
    }
}
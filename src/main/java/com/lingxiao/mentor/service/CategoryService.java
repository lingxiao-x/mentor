package com.lingxiao.mentor.service;

import com.lingxiao.mentor.entity.Category;
import java.util.List;
import java.util.Optional;

public interface CategoryService {
    List<Category> findAll();
    Optional<Category> findById(Long id);
    Category save(Category category);
    Category update(Long id, Category category);
    void deleteById(Long id);
    long count();
}

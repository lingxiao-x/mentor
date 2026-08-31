package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.Category;
import com.lingxiao.mentor.repository.CategoryRepository;
import com.lingxiao.mentor.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "categories", unless = "#result == null || #result.isEmpty()")
    public List<Category> findAll() {
        return categoryRepository.findAllByOrderBySortOrderAsc();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Category> findById(Long id) {
        return categoryRepository.findById(id);
    }

    @Override
    @CacheEvict(value = {"categories", "dashboardStats"}, allEntries = true)
    public Category save(Category category) {
        if (category != null && category.getName() != null) {
            category.setName(category.getName().trim());
        }
        if (categoryRepository.existsByName(category.getName())) {
            throw new IllegalArgumentException("分类名称已存在: " + category.getName());
        }
        return categoryRepository.save(category);
    }

    @Override
    @CacheEvict(value = {"categories", "dashboardStats"}, allEntries = true)
    public Category update(Long id, Category category) {
        if (category != null && category.getName() != null) {
            category.setName(category.getName().trim());
        }
        return categoryRepository.findById(id)
            .map(existing -> {
                // 名称变更时做唯一性校验（排除自身）
                if (!existing.getName().equals(category.getName())
                        && categoryRepository.existsByName(category.getName())) {
                    throw new IllegalArgumentException("分类名称已存在: " + category.getName());
                }
                existing.setName(category.getName());
                existing.setDescription(category.getDescription());
                existing.setColor(category.getColor());
                existing.setSortOrder(category.getSortOrder());
                return categoryRepository.save(existing);
            })
            .orElseThrow(() -> new IllegalArgumentException("分类不存在: id=" + id));
    }

    @Override
    @CacheEvict(value = {"categories", "dashboardStats"}, allEntries = true)
    public void deleteById(Long id) {
        categoryRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public long count() {
        return categoryRepository.count();
    }
}

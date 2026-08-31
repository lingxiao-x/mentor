package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.repository.TagRepository;
import com.lingxiao.mentor.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class TagServiceImpl implements TagService {

    private final TagRepository tagRepository;

    @Override
    @Transactional(readOnly = true)
    @Cacheable(value = "tags", unless = "#result == null || #result.isEmpty()")
    public List<Tag> findAll() {
        return tagRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Tag> findById(Long id) {
        return tagRepository.findById(id);
    }

    @Override
    @CacheEvict(value = "tags", allEntries = true)
    public Tag save(Tag tag) {
        if (tag != null && tag.getName() != null) {
            tag.setName(tag.getName().trim());
        }
        return tagRepository.save(tag);
    }

    /**
     * 按名称查询标签（忽略前后空白），找不到返回空 Optional
     */
    @Override
    @Transactional(readOnly = true)
    public Optional<Tag> findByName(String name) {
        if (!StringUtils.hasText(name)) {
            return Optional.empty();
        }
        return tagRepository.findByName(name.trim());
    }

    /**
     * 按名称查找标签；不存在则新建并返回。
     * 新建后需要刷新标签缓存列表。
     */
    @Override
    @CacheEvict(value = "tags", allEntries = true)
    public Tag getOrCreate(String name) {
        final String trimmed = StringUtils.hasText(name) ? name.trim() : "";
        if (trimmed.isEmpty()) {
            throw new IllegalArgumentException("标签名称不能为空");
        }
        return tagRepository.findByName(trimmed)
                .orElseGet(() -> tagRepository.save(Tag.builder().name(trimmed).build()));
    }

    @Override
    @CacheEvict(value = "tags", allEntries = true)
    public void deleteById(Long id) {
        tagRepository.deleteById(id);
    }
}

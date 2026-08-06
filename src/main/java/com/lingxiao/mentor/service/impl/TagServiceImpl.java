package com.lingxiao.mentor.service.impl;

import com.lingxiao.mentor.entity.Tag;
import com.lingxiao.mentor.repository.TagRepository;
import com.lingxiao.mentor.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class TagServiceImpl implements TagService {

    private final TagRepository tagRepository;

    @Override
    @Transactional(readOnly = true)
    public List<Tag> findAll() {
        return tagRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Tag> findById(Long id) {
        return tagRepository.findById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Tag> findByName(String name) {
        return tagRepository.findByName(name);
    }

    @Override
    public Tag save(Tag tag) {
        return tagRepository.save(tag);
    }

    @Override
    public Tag getOrCreate(String name) {
        return tagRepository.findByName(name)
            .orElseGet(() -> tagRepository.save(Tag.builder().name(name).build()));
    }

    @Override
    public void deleteById(Long id) {
        tagRepository.deleteById(id);
    }
}

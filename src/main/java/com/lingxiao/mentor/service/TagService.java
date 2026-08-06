package com.lingxiao.mentor.service;

import com.lingxiao.mentor.entity.Tag;
import java.util.List;
import java.util.Optional;

public interface TagService {
    List<Tag> findAll();
    Optional<Tag> findById(Long id);
    Optional<Tag> findByName(String name);
    Tag save(Tag tag);
    Tag getOrCreate(String name);
    void deleteById(Long id);
}

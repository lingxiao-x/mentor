package com.lingxiao.mentor.repository;

import com.lingxiao.mentor.entity.Note;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {
    Page<Note> findByStatus(String status, Pageable pageable);
    Page<Note> findByCategoryId(Long categoryId, Pageable pageable);
    Page<Note> findByCategoryIdAndStatus(Long categoryId, String status, Pageable pageable);

    @Query("SELECT n FROM Note n WHERE n.title LIKE %:keyword% OR n.summary LIKE %:keyword% OR n.content LIKE %:keyword%")
    Page<Note> search(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT n FROM Note n JOIN n.tags t WHERE t.name = :tagName")
    Page<Note> findByTagName(@Param("tagName") String tagName, Pageable pageable);

    @Query("SELECT COUNT(n) FROM Note n WHERE n.status = :status")
    long countByStatus(@Param("status") String status);

    /**
     * 按创建时间倒序查询前 N 条，通过 Pageable 动态指定数量
     */
    @Query("SELECT n FROM Note n ORDER BY n.createdAt DESC")
    List<Note> findRecent(Pageable pageable);
}

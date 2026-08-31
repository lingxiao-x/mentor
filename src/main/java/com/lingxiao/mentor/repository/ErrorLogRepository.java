package com.lingxiao.mentor.repository;

import com.lingxiao.mentor.entity.ErrorLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ErrorLogRepository extends JpaRepository<ErrorLog, Long> {
    Page<ErrorLog> findBySeverity(String severity, Pageable pageable);

    @Query("SELECT e FROM ErrorLog e WHERE e.title LIKE %:keyword% OR e.errorMessage LIKE %:keyword% OR e.solution LIKE %:keyword%")
    Page<ErrorLog> search(@Param("keyword") String keyword, Pageable pageable);

    /**
     * 按创建时间倒序查询前 N 条记录，通过 Pageable 动态指定数量（避免先查 10 条再截断）
     */
    @Query("SELECT e FROM ErrorLog e ORDER BY e.createdAt DESC")
    List<ErrorLog> findRecent(Pageable pageable);

    @Query("SELECT e.severity, COUNT(e) FROM ErrorLog e GROUP BY e.severity")
    List<Object[]> countBySeverity();

    long countBySeverity(String severity);

    /**
     * 已解决：solution 非空且非空白（纯空白字符视为未解决）
     */
    @Query("SELECT COUNT(e) FROM ErrorLog e WHERE e.solution IS NOT NULL AND TRIM(e.solution) <> ''")
    long countSolved();

    /**
     * 未解决：solution 为空 或 仅包含空白字符
     */
    @Query("SELECT COUNT(e) FROM ErrorLog e WHERE e.solution IS NULL OR TRIM(e.solution) = ''")
    long countUnsolved();
}

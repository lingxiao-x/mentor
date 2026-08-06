package com.lingxiao.mentor.repository;

import com.lingxiao.mentor.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DashboardRepository extends JpaRepository<Note, Long> {
    @Query("SELECT c.name, COUNT(n) FROM Category c LEFT JOIN c.notes n GROUP BY c.id ORDER BY COUNT(n) DESC")
    List<Object[]> countNotesByCategory();
    
    @Query("SELECT t.name, COUNT(n) FROM Tag t JOIN t.notes n GROUP BY t.id ORDER BY COUNT(n) DESC")
    List<Object[]> countNotesByTag();
}

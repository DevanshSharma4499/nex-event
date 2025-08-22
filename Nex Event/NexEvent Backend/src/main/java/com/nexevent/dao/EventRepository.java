package com.nexevent.dao;

import com.nexevent.entities.*;
import com.nexevent.enums.EventStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query; // Import Query
import org.springframework.data.repository.query.Param; // Import Param

import java.util.List;
import java.util.UUID;

@Repository
public interface EventRepository extends JpaRepository<Event, UUID> {

     
    List<Event> findByHost(User host);

     
    List<Event> findByStatus(EventStatus status);

     
    List<Event> findByCityIgnoreCase(String city);

    @Query("SELECT e FROM Event e WHERE e.status = 'UPCOMING' AND (" +
           "LOWER(e.eventName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.city) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.state) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    List<Event> searchUpcomingEvents(@Param("keyword") String keyword);
}

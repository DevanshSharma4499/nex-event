//// --- File: src/test/java/com/nexevent/service/impl/EventServiceImplTest.java ---
//package com.nexevent.service.impl;
//
//import com.nexevent.custom_exception.ResourceNotFoundException;
//import com.nexevent.custom_exception.UnauthorizedAccessException;
//import com.nexevent.dao.EventRepository;
//import com.nexevent.dto.CreateEventRequest;
//import com.nexevent.dto.EventDto;
//import com.nexevent.dto.UpdateEventRequest;
//import com.nexevent.entities.Event;
//import com.nexevent.entities.User;
//import com.nexevent.enums.EventStatus;
//import com.nexevent.mapper.EventMapper;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//import org.junit.jupiter.api.extension.ExtendWith;
//import org.mockito.InjectMocks;
//import org.mockito.Mock;
//import org.mockito.junit.jupiter.MockitoExtension;
//
//import java.time.LocalDateTime;
//import java.util.Optional;
//import java.util.UUID;
//
//import static org.junit.jupiter.api.Assertions.*;
//import static org.mockito.ArgumentMatchers.any;
//import static org.mockito.Mockito.*;
//
// 
//@ExtendWith(MockitoExtension.class) // Enables Mockito annotations
//class EventServiceImplTest {
//
//    // @Mock creates a mock implementation for the dependency.
//    @Mock
//    private EventRepository eventRepository;
//
//    @Mock
//    private EventMapper eventMapper;
//
//    // @InjectMocks creates an instance of the class and injects the mocks into it.
//    @InjectMocks
//    private EventServiceImpl eventService;
//
//    // We will use these objects in multiple tests.
//    private User eventHost;
//    private User anotherUser;
//    private Event sampleEvent;
//    private UUID eventId;
//
//    // @BeforeEach runs before each test method. It's used for setup.
//    @BeforeEach
//    void setUp() {
//        eventId = UUID.randomUUID();
//        UUID hostId = UUID.randomUUID();
//        UUID otherUserId = UUID.randomUUID();
//
//        eventHost = new User();
//        eventHost.setUserId(hostId);
//        eventHost.setEmail("host@example.com");
//
//        anotherUser = new User();
//        anotherUser.setUserId(otherUserId);
//        anotherUser.setEmail("another@example.com");
//
//        sampleEvent = new Event();
//        sampleEvent.setEventId(eventId);
//        sampleEvent.setEventName("Original Event Name");
//        sampleEvent.setHost(eventHost);
//        sampleEvent.setStatus(EventStatus.UPCOMING);
//    }
//
//    @Test
//    void createEvent_shouldCreateAndReturnEventDto() {
//        // Arrange: Setup the test data and mock behavior.
//        CreateEventRequest request = new CreateEventRequest();
//        request.setEventName("New Concert");
//
//        // When the mapper is called with the request, return our sampleEvent
//        when(eventMapper.toEvent(any(CreateEventRequest.class))).thenReturn(sampleEvent);
//        // When the repository's save method is called, return the saved event
//        when(eventRepository.save(any(Event.class))).thenReturn(sampleEvent);
//        // When the mapper is called to create the DTO, return a new DTO
//        when(eventMapper.toEventDto(any(Event.class))).thenReturn(new EventDto());
//
//        // Act: Call the method we are testing.
//        EventDto result = eventService.createEvent(request, eventHost);
//
//        // Assert: Verify the results.
//        assertNotNull(result); // The result should not be null
//        // Verify that the save method on the repository was called exactly one time.
//        verify(eventRepository, times(1)).save(sampleEvent);
//        assertEquals(eventHost, sampleEvent.getHost()); // Check if the host was set correctly
//        assertEquals(EventStatus.UPCOMING, sampleEvent.getStatus()); // Check if status was set
//    }
//
//    @Test
//    void updateEvent_shouldUpdateSuccessfully_whenUserIsHost() {
//        // Arrange
//        UpdateEventRequest request = new UpdateEventRequest();
//        request.setEventName("Updated Event Name");
//
//        // When the repository is asked for the event, return our sampleEvent
//        when(eventRepository.findById(eventId)).thenReturn(Optional.of(sampleEvent));
//        // When the repository saves the event, return the same event
//        when(eventRepository.save(any(Event.class))).thenReturn(sampleEvent);
//        when(eventMapper.toEventDto(any(Event.class))).thenReturn(new EventDto());
//
//        // Act
//        eventService.updateEvent(eventId, request, eventHost);
//
//        // Assert
//        verify(eventRepository, times(1)).save(sampleEvent); // Verify save was called
//        assertEquals("Updated Event Name", sampleEvent.getEventName()); // Verify the name was updated
//    }
//
//    @Test
//    void updateEvent_shouldThrowUnauthorizedAccessException_whenUserIsNotHost() {
//        // Arrange
//        UpdateEventRequest request = new UpdateEventRequest();
//        request.setEventName("Attempted Update");
//
//        // When the repository is asked for the event, return our sampleEvent which is owned by 'eventHost'
//        when(eventRepository.findById(eventId)).thenReturn(Optional.of(sampleEvent));
//
//        // Act & Assert
//        // We expect an UnauthorizedAccessException to be thrown when 'anotherUser' tries to update.
//        assertThrows(UnauthorizedAccessException.class, () -> {
//            eventService.updateEvent(eventId, request, anotherUser);
//        });
//
//        // Verify that the save method was NEVER called.
//        verify(eventRepository, never()).save(any(Event.class));
//    }
//
//    @Test
//    void cancelEvent_shouldChangeStatusToCancelled_whenUserIsHost() {
//        // Arrange
//        when(eventRepository.findById(eventId)).thenReturn(Optional.of(sampleEvent));
//        when(eventRepository.save(any(Event.class))).thenReturn(sampleEvent);
//
//        // Act
//        eventService.cancelEvent(eventId, eventHost);
//
//        // Assert
//        verify(eventRepository, times(1)).save(sampleEvent);
//        assertEquals(EventStatus.CANCELLED, sampleEvent.getStatus()); // Check that the status is now CANCELLED
//    }
//
//    @Test
//    void getEventById_shouldThrowResourceNotFoundException_whenEventNotFound() {
//        // Arrange
//        UUID nonExistentId = UUID.randomUUID();
//        // When the repository is asked for an ID that doesn't exist, return an empty Optional
//        when(eventRepository.findById(nonExistentId)).thenReturn(Optional.empty());
//
//        // Act & Assert
//        assertThrows(ResourceNotFoundException.class, () -> {
//            eventService.getEventById(nonExistentId);
//        });
//    }
//}

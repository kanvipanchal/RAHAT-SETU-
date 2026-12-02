package com.rahatsetu.backend.relief.service;

import com.rahatsetu.backend.relief.models.Notification;
import com.rahatsetu.backend.relief.repository.NotificationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class NotificationService {
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public Notification createNotification(Notification notification) {
        return notificationRepository.save(notification);
    }

    public Optional<Notification> getNotificationById(Long id) {
        return notificationRepository.findById(id);
    }

    public List<Notification> getAllNotificationsByUserId(Long userId) {
        return notificationRepository.findByUserId(userId);
    }

    public List<Notification> getUnreadNotificationsByUserId(Long userId) {
        return notificationRepository.findByUserIdAndIsReadFalse(userId, false);
    }

    public Notification markAsRead(Long id) {
        return notificationRepository.findById(id)
            .map(notification -> {
                notification.setRead(true);
                return notification;
            })
            .orElseThrow(() -> new RuntimeException("Notification not found with id: " + id));
    }

    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }
}
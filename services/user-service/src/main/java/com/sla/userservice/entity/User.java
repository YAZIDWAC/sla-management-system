package com.sla.userservice.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor

public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;
    private Long authUserId; // ref auth

    private String prenom;
    private String email;
    private String telephone;
    @Enumerated(EnumType.STRING)
    private Role role;

    private LocalDateTime datecreation;

    @Enumerated(EnumType.STRING)
    private UserStatus status;

    @PrePersist
    public void prePersist() {
        this.datecreation = LocalDateTime.now();
    }
}

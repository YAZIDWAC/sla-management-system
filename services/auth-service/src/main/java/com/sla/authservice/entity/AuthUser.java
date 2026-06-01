package com.sla.authservice.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    private String prenom;

    private String email;

    private String password;

    private Long userId;

    @Enumerated(EnumType.STRING)
    private Role role;

    // NEW
    private String status;

    // account activated or not
    private Boolean enabled = false;

    // setup password token
    private String setupToken;

    // token expiration
    private LocalDateTime tokenExpiration;
}
package com.sla.authservice.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PasswordSetupToken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nom;

    private String prenom;
    private String email;

    private String token;

    private LocalDateTime expirationDate;

    private boolean used;
    @Enumerated(EnumType.STRING)
    private Role role;
}
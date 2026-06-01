package com.sla.authservice.dto;

import lombok.Data;

import com.sla.authservice.entity.Role;
@Data
public class RegisterRequest {
    private String email;
    private String password;
    private Long userId;
    private Role role;
    private String nom;

    private String prenom;
}
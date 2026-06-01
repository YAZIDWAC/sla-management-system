package com.sla.authservice.dto;

import com.sla.authservice.entity.Role;
import lombok.Data;

@Data
public class CreatePasswordTokenRequest {

    private String email;
    private Role role;
    private String nom;

    private String prenom;
}
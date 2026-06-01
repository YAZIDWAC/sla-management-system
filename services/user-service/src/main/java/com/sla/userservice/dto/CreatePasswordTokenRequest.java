package com.sla.userservice.dto;

import lombok.Data;

@Data
public class CreatePasswordTokenRequest {

    private String email;
    private String role;
    private String nom;

    private String prenom;
}
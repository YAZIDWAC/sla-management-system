package com.sla.userservice.dto;

import com.sla.userservice.entity.Role;
import lombok.Data;

@Data
public class RequestAccessDTO {

    private String nom;

    private String prenom;

    private String email;

    private Role role;
}
package com.sla.userservice.dto;

import com.sla.userservice.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import lombok.Data;
import lombok.NonNull;

@Data
public class UserDTO {
    @NotBlank(message = "Le nom est obligatoire")
    private String nom;
    @NotBlank(message = "Le prenom est obligatoire")
    private String prenom;
    @Email(message = "email invalide ")
    @NotBlank(message = "Email est obligatoire")

    private String email;
    private String telephone;
    @NonNull
    private Role role;

}

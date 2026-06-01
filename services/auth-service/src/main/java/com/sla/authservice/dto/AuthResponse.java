package com.sla.authservice.dto;

public class AuthResponse {

    private String token;

    private String role;

    private String nom;

    private String prenom;

    private String email;

    public AuthResponse(
            String token,
            String role,
            String nom,
            String prenom,
            String email
    ) {
        this.token = token;
        this.role = role;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
    }

    public String getToken() {
        return token;
    }

    public String getRole() {
        return role;
    }

    public String getNom() {
        return nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public String getEmail() {
        return email;
    }
}
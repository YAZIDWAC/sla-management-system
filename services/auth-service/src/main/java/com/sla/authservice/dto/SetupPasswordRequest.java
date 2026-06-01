package com.sla.authservice.dto;

public record SetupPasswordRequest(
        String token,
        String password
) {}
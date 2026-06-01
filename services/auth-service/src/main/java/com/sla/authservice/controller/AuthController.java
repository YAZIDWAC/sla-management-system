package com.sla.authservice.controller;

import com.sla.authservice.dto.*;
import com.sla.authservice.entity.AuthUser;
import com.sla.authservice.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/test")
    public String test() {
        return "JWT WORKS";
    }

    @GetMapping("/admin/test")
    public String adminTest() {
        return "ADMIN ACCESS";
    }

    @GetMapping("/agent/test")
    public String agentTest() {
        return "AGENT ACCESS";
    }

    @GetMapping("/client/test")
    public String clientTest() {
        return "CLIENT ACCESS";
    }

    @GetMapping("/helpdesk/test")
    public String helpdeskTest() {
        return "HELPDESK ACCESS";
    }

    @PostMapping("/create-password-token")
    public void createPasswordToken(
            @RequestBody CreatePasswordTokenRequest request) {
        authService.createPasswordToken(request);
    }

    @GetMapping("/user-id/{email}")
    public ResponseEntity<Long> getAuthUserIdByEmail(
            @PathVariable String email) {
        Long id = authService.getAuthUserIdByEmail(email);
        return ResponseEntity.ok(id);
    }

    @PostMapping("/setup-password")
    public ResponseEntity<?> setupPassword(
            @RequestBody SetupPasswordRequest request) {

        System.out.println(">>> SETUP PASSWORD CALLED");

        authService.setupPassword(
                request.token(),
                request.password()
        );

        return ResponseEntity.ok("Password created");
    }

    @PostMapping("/approve/{id}")
    public ResponseEntity<?> approveUser(@PathVariable Long id) {
        AuthUser user = authService.approveUser(id);
        return ResponseEntity.ok(user);
    }
}
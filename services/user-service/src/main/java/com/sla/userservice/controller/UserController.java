package com.sla.userservice.controller;

import com.sla.userservice.dto.RequestAccessDTO;
import com.sla.userservice.dto.UserDTO;
import com.sla.userservice.dto.UserResponseDTO;
import com.sla.userservice.service.IUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

    private final IUserService userService;

    // ── Créer user ─────────────────────────────────────
    @PostMapping
    public UserResponseDTO createUser(
            @Valid @RequestBody UserDTO userDTO) {
        return userService.createUser(userDTO);
    }

    // ── Tous les users ─────────────────────────────────
    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    // ── User par ID ────────────────────────────────────
    @GetMapping("/{id}")
    public UserResponseDTO getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    // ── User par email ─────────────────────────────────
    @GetMapping("/email/{email}")
    public UserResponseDTO getUserByEmail(@PathVariable String email) {
        return userService.getUsersByEmail(email);
    }

    // ── Recherche par nom ──────────────────────────────
    @GetMapping("/search")
    public List<UserResponseDTO> getUsersByName(@RequestParam String nom) {
        return userService.getUsersByName(nom);
    }

    // ── Modifier user ──────────────────────────────────
    @PutMapping("/{id}")
    public UserResponseDTO updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UserDTO userDTO) {
        return userService.updateUser(id, userDTO);
    }

    // ── Demande accès via UserDTO ──────────────────────
    @PostMapping("/request")
    public UserResponseDTO requestAccessUserDTO(
            @RequestBody UserDTO dto) {
        return userService.requestAccess(dto);
    }

    // ── Demande accès via RequestAccessDTO ────────────
    @PostMapping("/request-access")
    public UserResponseDTO requestAccess(
            @RequestBody RequestAccessDTO request) {
        return userService.requestAccess(request);
    }

    // ── Supprimer user ─────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    // ── Approuver user ─────────────────────────────────
    @PutMapping("/approve/{id}")
    public UserResponseDTO approveUser(@PathVariable Long id) {
        return userService.approveUser(id);
    }

    // ── Mettre à jour authUserId ───────────────────────
    // Appelé par auth-service après setupPassword
    // Utilise @RequestBody pour éviter le problème d'encodage du @
    @PutMapping("/update-auth-id")
    public ResponseEntity<?> updateAuthUserId(
            @RequestBody UpdateAuthIdRequest request) {

        System.out.println(">>> update-auth-id reçu: email="
                + request.email()
                + " authUserId=" + request.authUserId());

        userService.updateAuthUserId(
                request.email(),
                request.authUserId()
        );

        return ResponseEntity.ok("authUserId mis à jour");
    }

    // DTO local pour update-auth-id
    record UpdateAuthIdRequest(String email, Long authUserId) {}
}
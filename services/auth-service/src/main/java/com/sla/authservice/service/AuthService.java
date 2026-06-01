package com.sla.authservice.service;

import com.sla.authservice.client.UserServiceClient;
import com.sla.authservice.dto.*;
import com.sla.authservice.entity.AuthUser;
import com.sla.authservice.entity.PasswordSetupToken;
import com.sla.authservice.repository.AuthUserRepository;
import com.sla.authservice.repository.PasswordSetupTokenRepository;
import com.sla.authservice.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final EmailService emailService;
    private final AuthUserRepository authUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final PasswordSetupTokenRepository tokenRepository;
    private final UserServiceClient userServiceClient;

    // ── Register ───────────────────────────────────────
    public AuthResponse register(RegisterRequest request) {

        AuthUser user = new AuthUser();
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());
        user.setStatus("ACTIVE");
        user.setEnabled(true);

        AuthUser saved = authUserRepository.save(user);

        String token = jwtService.generateToken(
                saved.getEmail(),
                saved.getRole().name()
        );

        return new AuthResponse(
                token,
                saved.getRole().name(),
                saved.getNom(),
                saved.getPrenom(),
                saved.getEmail()
        );
    }

    // ── Login ──────────────────────────────────────────
    public AuthResponse login(LoginRequest request) {

        AuthUser user = authUserRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new AuthResponse(
                token,
                user.getRole().name(),
                user.getNom(),
                user.getPrenom(),
                user.getEmail()
        );
    }

    // ── Créer token password ───────────────────────────
    public void createPasswordToken(CreatePasswordTokenRequest request) {

        String token = UUID.randomUUID().toString();

        PasswordSetupToken passwordToken = PasswordSetupToken.builder()
                .email(request.getEmail())
                .role(request.getRole())
                .nom(request.getNom())
                .prenom(request.getPrenom())
                .token(token)
                .expirationDate(LocalDateTime.now().plusHours(24))
                .used(false)
                .build();

        tokenRepository.save(passwordToken);

        emailService.sendPasswordSetupEmail(request.getEmail(), token);

        System.out.println("TOKEN GENERATED : " + token);
    }

    // ── Setup password ─────────────────────────────────
    public void setupPassword(String token, String password) {

        // 1. Trouver le token
        PasswordSetupToken passwordToken = tokenRepository
                .findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid token"));

        // 2. Vérifier token non utilisé
        if (passwordToken.isUsed()) {
            throw new RuntimeException("Token already used");
        }

        // 3. Vérifier token non expiré
        if (passwordToken.getExpirationDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Token expired");
        }

        // 4. Créer ou mettre à jour AuthUser
        AuthUser authUser = authUserRepository
                .findByEmail(passwordToken.getEmail())
                .orElse(new AuthUser());

        authUser.setNom(passwordToken.getNom());
        authUser.setPrenom(passwordToken.getPrenom());
        authUser.setEmail(passwordToken.getEmail());
        authUser.setPassword(passwordEncoder.encode(password));
        authUser.setRole(passwordToken.getRole());
        authUser.setStatus("ACTIVE");
        authUser.setEnabled(true);

        // 5. Sauvegarder et récupérer l'ID généré
        AuthUser savedAuthUser = authUserRepository.save(authUser);

        System.out.println(">>> AuthUser sauvegardé ID: "
                + savedAuthUser.getId()
                + " email: " + savedAuthUser.getEmail());

        // 6. Notifier user-service via RequestBody (pas de problème @)
        try {
            userServiceClient.updateAuthUserId(
                    new UserServiceClient.UpdateAuthIdRequest(
                            savedAuthUser.getEmail(),
                            savedAuthUser.getId()
                    )
            );
            System.out.println(">>> authUserId envoyé à user-service: "
                    + savedAuthUser.getId());

        } catch (Exception e) {
            System.out.println(">>> user-service non joignable: "
                    + e.getMessage());
        }

        // 7. Marquer token utilisé
        passwordToken.setUsed(true);
        tokenRepository.save(passwordToken);
    }

    // ── Approuver utilisateur ──────────────────────────
    public AuthUser approveUser(Long id) {

        AuthUser user = authUserRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (Boolean.TRUE.equals(user.getEnabled())) {
            throw new RuntimeException("User already approved");
        }

        user.setEnabled(true);
        user.setStatus("ACTIVE");

        String token = UUID.randomUUID().toString();

        PasswordSetupToken passwordToken = PasswordSetupToken.builder()
                .email(user.getEmail())
                .nom(user.getNom())
                .prenom(user.getPrenom())
                .role(user.getRole())
                .token(token)
                .expirationDate(LocalDateTime.now().plusHours(24))
                .used(false)
                .build();

        tokenRepository.save(passwordToken);

        emailService.sendPasswordSetupEmail(user.getEmail(), token);

        System.out.println(">>> Email setup envoyé à: " + user.getEmail());

        return authUserRepository.save(user);
    }

    // ── Récupérer ID par email ─────────────────────────
    public Long getAuthUserIdByEmail(String email) {
        return authUserRepository
                .findByEmail(email)
                .map(AuthUser::getId)
                .orElseThrow(() -> new RuntimeException(
                        "AuthUser non trouvé: " + email));
    }
}
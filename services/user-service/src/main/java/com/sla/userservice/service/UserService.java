package com.sla.userservice.service;

import com.sla.userservice.client.AuthServiceClient;
import com.sla.userservice.dto.*;
import com.sla.userservice.entity.*;
import com.sla.userservice.exception.UserNotFoundException;
import com.sla.userservice.mapper.UserMapper;
import com.sla.userservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService implements IUserService {

    private final AuthServiceClient authServiceClient;
    private final UserRepository userRepository;
    private final UserMapper userMapper;

    // ── Créer user (admin) ─────────────────────────────
    @Override
    public UserResponseDTO createUser(UserDTO userDTO) {

        User user = userMapper.toEntity(userDTO);
        user.setStatus(UserStatus.ACTIVE);
        User savedUser = userRepository.save(user);

        try {
            CreatePasswordTokenRequest request =
                    new CreatePasswordTokenRequest();
            request.setEmail(savedUser.getEmail());
            request.setRole(savedUser.getRole().name());
            request.setNom(savedUser.getNom());
            request.setPrenom(savedUser.getPrenom());

            authServiceClient.createPasswordToken(request);

            // ✅ Récupérer authUserId et le sauvegarder
            Long authUserId = authServiceClient
                    .getAuthUserIdByEmail(savedUser.getEmail());

            if (authUserId != null) {
                savedUser.setAuthUserId(authUserId);
                userRepository.save(savedUser);
                System.out.println(">>> authUserId sauvegardé : " + authUserId);
            }

        } catch (Exception e) {
            System.out.println("AUTH SERVICE ERROR : " + e.getMessage());
        }

        return userMapper.toDTO(savedUser);
    }

    // ── Request access (utilisateur nouveau) ──────────
    @Override
    public UserResponseDTO requestAccess(RequestAccessDTO request) {

        // Vérifier doublon email
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException(
                    "Email déjà utilisé : " + request.getEmail());
        }

        User user = new User();
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());
        user.setStatus(UserStatus.PENDING); // ← PENDING, pas encore approuvé

        User savedUser = userRepository.save(user);

        System.out.println(">>> Demande accès créée PENDING : "
                + savedUser.getEmail());

        return userMapper.toDTO(savedUser);
    }

    // ── Request access depuis UserDTO ──────────────────
    @Override
    public UserResponseDTO requestAccess(UserDTO dto) {
        User user = userMapper.toEntity(dto);
        user.setStatus(UserStatus.PENDING);
        User savedUser = userRepository.save(user);
        return userMapper.toDTO(savedUser);
    }

    // ── Approuver user (admin) ─────────────────────────
    @Override
    public UserResponseDTO approveUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(
                        "User not found with id: " + id));

        if (user.getStatus() == UserStatus.ACTIVE) {
            throw new RuntimeException("User already approved");
        }

        // 1. Activer dans user-service
        user.setStatus(UserStatus.ACTIVE);
        User updatedUser = userRepository.save(user);

        // 2. Créer token password dans auth-service
        try {
            CreatePasswordTokenRequest request =
                    new CreatePasswordTokenRequest();
            request.setEmail(updatedUser.getEmail());
            request.setRole(updatedUser.getRole().name());
            request.setNom(updatedUser.getNom());
            request.setPrenom(updatedUser.getPrenom());

            authServiceClient.createPasswordToken(request);

            System.out.println(">>> Token password envoyé à : "
                    + updatedUser.getEmail());

            // ✅ 3. Attendre que setupPassword soit fait
            //       puis récupérer authUserId via endpoint dédié
            // Note : authUserId sera null jusqu'à ce que
            // l'utilisateur clique sur le lien et crée son password.
            // On le met à jour dans setupPassword via un callback.

        } catch (Exception e) {
            System.out.println("TOKEN CREATION FAILED : " + e.getMessage());
        }

        return userMapper.toDTO(updatedUser);
    }

    // ── Autres méthodes ────────────────────────────────
    @Override
    public UserResponseDTO updateUser(Long id, UserDTO userDTO) {
        User existing = userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(
                        "User not found: " + id));
        existing.setNom(userDTO.getNom());
        existing.setPrenom(userDTO.getPrenom());
        existing.setEmail(userDTO.getEmail());
        existing.setRole(userDTO.getRole());
        return userMapper.toDTO(userRepository.save(existing));
    }

    @Override
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new UserNotFoundException("User not found: " + id);
        }
        userRepository.deleteById(id);
    }

    @Override
    public UserResponseDTO getUserById(Long id) {
        return userMapper.toDTO(
                userRepository.findById(id)
                        .orElseThrow(() -> new UserNotFoundException(
                                "User not found: " + id)));
    }

    @Override
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
                .stream().map(userMapper::toDTO).toList();
    }

    @Override
    public List<UserResponseDTO> getUsersByName(String nom) {
        return userRepository.findByNom(nom)
                .stream().map(userMapper::toDTO).toList();
    }

    @Override
    public UserResponseDTO getUsersByEmail(String email) {
        return userMapper.toDTO(
                userRepository.findByEmail(email)
                        .orElseThrow(() -> new UserNotFoundException(
                                "User not found")));
    }
    @Override
    public void updateAuthUserId(String email, Long authUserId) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserNotFoundException(
                        "User non trouvé : " + email));
        user.setAuthUserId(authUserId);
        userRepository.save(user);
        System.out.println(">>> authUserId mis à jour pour "
                + email + " → " + authUserId);
    }
}
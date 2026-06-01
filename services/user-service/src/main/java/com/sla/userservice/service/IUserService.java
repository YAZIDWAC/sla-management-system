package com.sla.userservice.service;

import com.sla.userservice.dto.RequestAccessDTO;
import com.sla.userservice.dto.UserDTO;
import com.sla.userservice.dto.UserResponseDTO;
import com.sla.userservice.entity.User;

import java.util.List;

public interface IUserService {

    UserResponseDTO createUser(UserDTO userDTO);

    UserResponseDTO updateUser(Long id, UserDTO userDTO);

    void deleteUser(Long id);

    UserResponseDTO getUserById(Long id);

    List<UserResponseDTO> getAllUsers();

    List<UserResponseDTO> getUsersByName(String nom);

    void updateAuthUserId(String email, Long authUserId);


    UserResponseDTO getUsersByEmail(String email);
    UserResponseDTO requestAccess(UserDTO dto);
    UserResponseDTO approveUser(Long id);
    UserResponseDTO requestAccess(RequestAccessDTO request);

}

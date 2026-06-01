package com.sla.userservice.mapper;

import com.sla.userservice.dto.UserDTO;
import com.sla.userservice.dto.UserResponseDTO;
import com.sla.userservice.entity.Role;
import com.sla.userservice.entity.User;
import com.sla.userservice.entity.UserStatus;

import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {

    User toEntity(UserDTO dto);

    UserResponseDTO toDTO(User user);

    default Role map(String value) {
        if (value == null) {
            return null;
        }
        return Role.valueOf(value);
    }

    default String map(UserStatus status) {
        if (status == null) {
            return null;
        }
        return status.name();
    }

    default String map(Role role) {
        if (role == null) {
            return null;
        }
        return role.name();
    }
}
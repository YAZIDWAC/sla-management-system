package com.sla.authservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
        name = "user-service",
        url = "http://localhost:8080"
)
public interface UserServiceClient {

    @PutMapping("/users/update-auth-id")
    void updateAuthUserId(
            @RequestBody UpdateAuthIdRequest request
    );

    // DTO local
    record UpdateAuthIdRequest(String email, Long authUserId) {}
}
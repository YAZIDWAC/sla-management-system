package com.sla.userservice.client;

import com.sla.userservice.dto.CreatePasswordTokenRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "auth-service", url = "http://localhost:8081")
public interface AuthServiceClient {

    // Existant — envoyer token password
    @PostMapping("/auth/create-password-token")
    void createPasswordToken(
            @RequestBody CreatePasswordTokenRequest request
    );

    // ✅ NOUVEAU — récupérer authUserId par email après setupPassword
    @GetMapping("/auth/user-id/{email}")
    Long getAuthUserIdByEmail(@PathVariable("email") String email);
}
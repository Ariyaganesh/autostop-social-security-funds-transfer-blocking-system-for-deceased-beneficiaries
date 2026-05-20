package com.pension.controller;

import com.pension.dto.Dto;
import com.pension.entity.User;
import com.pension.repository.UserRepository;
import com.pension.security.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtUtils jwtUtils;
    private final UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody Dto.LoginRequest req) {
        try {
            Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    req.getUsername(), req.getPassword())
            );
            String token = jwtUtils.generateToken(auth);
            User user = userRepository
                .findByUsername(req.getUsername())
                .orElseThrow();
            return ResponseEntity.ok(
                Dto.LoginResponse.builder()
                    .token(token)
                    .username(user.getUsername())
                    .fullName(user.getFullName())
                    .role(user.getRole())
                    .userId(user.getId())
                    .build());
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401)
                .body(java.util.Map.of(
                    "error", "Invalid username or password"));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository
            .findByUsername(username).orElseThrow();
        return ResponseEntity.ok(
            Dto.LoginResponse.builder()
                .username(user.getUsername())
                .fullName(user.getFullName())
                .role(user.getRole())
                .userId(user.getId())
                .build());
    }
}
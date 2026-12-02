package com.rahatsetu.backend.security.controller;

import com.rahatsetu.backend.security.jwt.JwtService;
import com.rahatsetu.backend.security.models.Role;
import com.rahatsetu.backend.security.models.User;
import com.rahatsetu.backend.security.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserService userService;

    public AuthController(AuthenticationManager authenticationManager, JwtService jwtService, UserService userService) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userService = userService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        User user = userService.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(authentication);
        AuthResponse response = new AuthResponse(
                null,
                token,
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().name(),
                user.getPhone()
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        if (userService.existsByEmail(request.email())) {
            return ResponseEntity.badRequest().body(new AuthResponse("Email already in use"));
        }

        // Generate username from email (part before @)
        String username = request.email().split("@")[0];
        if (!userService.existsByUsername(username)) {
            username = username + "_" + System.currentTimeMillis() % 1000;
        }

        Role role = Role.fromString(request.role());
        User user = userService.createUser(
                username,
                request.name(),
                request.email(),
                request.password(),
                role,
                request.phone()
        );

        // For login, users authenticate with email
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        String token = jwtService.generateToken(authentication);
        AuthResponse response = new AuthResponse(
                null,
                token,
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole().name(),
                user.getPhone()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    public record AuthResponse(
        String message,
        String token,
        Long id,
        String name,
        String email,
        String role,
        String phone
    ) {
        public AuthResponse(String message) {
            this(message, null, null, null, null, null, null);
        }
    }

    public record LoginRequest(String email, String password) {}
    public record RegisterRequest(String name, String email, String password, String role, String phone) {}
}
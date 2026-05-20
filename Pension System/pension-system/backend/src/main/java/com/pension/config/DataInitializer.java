package com.pension.config;

import com.pension.entity.User;
import com.pension.enums.Role;
import com.pension.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            createUsers();
        } else {
            // Update all passwords to correct hash
            updatePasswords();
        }
    }

    private void updatePasswords() {
        String encoded = passwordEncoder.encode("password123");
        System.out.println("============================");
        System.out.println("Updating all user passwords");
        System.out.println("Encoded: " + encoded);
        System.out.println("============================");

        userRepository.findAll().forEach(user -> {
            user.setPassword(encoded);
            userRepository.save(user);
            System.out.println("Updated: " + user.getUsername());
        });
    }

    private void createUsers() {
        String encoded = passwordEncoder.encode("password123");
        System.out.println("============================");
        System.out.println("Creating users...");
        System.out.println("Encoded: " + encoded);
        System.out.println("============================");

        createUser("family1",   encoded, "Lakshmi Devi",
            "lakshmi@gmail.com",    "9876543210", Role.FAMILY);
        createUser("family2",   encoded, "Kamala Selvam",
            "kamala@gmail.com",     "9876543211", Role.FAMILY);
        createUser("vao1",      encoded, "VAO Rajan",
            "vao@tn.gov.in",        "9876543212", Role.VAO);
        createUser("tahsildar1",encoded, "Tahsildar Senthil",
            "tahsildar@tn.gov.in",  "9876543213", Role.TAHSILDAR);
        createUser("welfare1",  encoded, "Welfare Officer Priya",
            "welfare@tn.gov.in",    "9876543214", Role.SOCIAL_WELFARE);
        createUser("treasury1", encoded, "Treasury Kumar",
            "treasury@tn.gov.in",   "9876543215", Role.TREASURY);
        createUser("bank1",     encoded, "Bank Officer Meena",
            "bank@sbi.in",          "9876543216", Role.BANK);
        createUser("admin",     encoded, "System Admin",
            "admin@tn.gov.in",      "9876543217", Role.ADMIN);

        System.out.println("All users created!");
    }

    private void createUser(String username, String password,
            String fullName, String email,
            String phone, Role role) {
        User user = User.builder()
                .username(username)
                .password(password)
                .fullName(fullName)
                .email(email)
                .phone(phone)
                .role(role)
                .isActive(true)
                .build();
        userRepository.save(user);
        System.out.println("Created: " + username);
    }
}
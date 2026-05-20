package com.pension;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class PensionApplication {
    public static void main(String[] args) {

        BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();
        String hash = encoder.encode("password123");

        System.out.println("");
        System.out.println("==================================");
        System.out.println("HASH = " + hash);
        System.out.println("==================================");
        System.out.println("");

        SpringApplication.run(PensionApplication.class, args);
    }
}
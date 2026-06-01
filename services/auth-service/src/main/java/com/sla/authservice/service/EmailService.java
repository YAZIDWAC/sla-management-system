package com.sla.authservice.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendPasswordSetupEmail(String toEmail, String token) {

        String setupLink =
                "http://localhost:4200/setup-password?token=" + token;

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);

        message.setSubject("Welcome to SLA Platform - Create Your Password");

        message.setText(
                "Hello,\n\n" +

                        "Welcome to the SLA Management Platform.\n\n" +

                        "Your account has been approved successfully by the administrator.\n\n" +

                        "To activate your account and create your password, please click the link below:\n\n" +

                        setupLink + "\n\n" +

                        "Important:\n" +
                        "- This link is valid for 24 hours.\n" +
                        "- The link can only be used once.\n\n" +

                        "If you did not request this account, please ignore this email.\n\n" +

                        "Best regards,\n" +
                        "SLA Platform Team"
        );

        mailSender.send(message);

        System.out.println("EMAIL SENT TO : " + toEmail);
    }
}
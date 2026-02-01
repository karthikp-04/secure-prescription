package com.prescription.secure_prescription.controller;

import com.prescription.secure_prescription.dto.LoginRequest;
import com.prescription.secure_prescription.dto.RegisterRequest;
import com.prescription.secure_prescription.dto.VerifyOtpRequest;
import com.prescription.secure_prescription.model.User;
import com.prescription.secure_prescription.repository.UserRepository;
import com.prescription.secure_prescription.security.OtpUtil;
import com.prescription.secure_prescription.security.PasswordUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {

        if (userRepository.findByUsername(request.username) != null) {
            return "User already exists";
        }
        if (userRepository.findByEmail(request.email) != null) {
            return "Email already exists";
        }

        String salt = PasswordUtil.generateSalt();
        String hashedPassword =
                PasswordUtil.hashPassword(request.password, salt);

        User user = new User();
        user.setUsername(request.username);
        user.setEmail(request.email);
        user.setSalt(salt);
        user.setPasswordHash(hashedPassword);
        user.setRole(request.role);

        userRepository.save(user);

        return "User registered successfully";
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {

        User user = userRepository.findByUsername(request.username);
        if (user == null) {
            return "User not found";
        }

        String hashed = PasswordUtil.hashPassword(
                request.password, user.getSalt()
        );

        if (!hashed.equals(user.getPasswordHash())) {
            return "Invalid password";
        }

        String otp = OtpUtil.generateOtp();
        user.setOtp(otp);
        user.setOtpExpiry(OtpUtil.expiryTime());
        userRepository.save(user);

        System.out.println("OTP for " + user.getUsername() + " = " + otp);

        return "OTP generated. Please verify.";
    }

    @PostMapping("/verify-otp")
    public String verifyOtp(@RequestBody VerifyOtpRequest request) {

        User user = userRepository.findByUsername(request.username);
        if (user == null) {
            return "User not found";
        }

        if (user.getOtp() == null ||
                System.currentTimeMillis() > user.getOtpExpiry()) {
            return "OTP expired";
        }

        if (!user.getOtp().equals(request.otp)) {
            return "Invalid OTP";
        }
        user.setAuthenticated(true);

        user.setOtp(null);
        user.setOtpExpiry(null);
        userRepository.save(user);

        return "Login successful:" + user.getRole();

    }

    @PostMapping("/logout")
    public String logout(@RequestParam String username) {
        User user = userRepository.findByUsername(username);
        if (user != null) {
            user.setAuthenticated(false);
            userRepository.save(user);
        }
        return "Logged out";
    }






}

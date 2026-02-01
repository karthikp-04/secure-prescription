package com.prescription.secure_prescription.security;

import java.util.Random;

public class OtpUtil {

    public static String generateOtp() {
        return String.valueOf(100000 + new Random().nextInt(900000));
    }

    public static long expiryTime() {
        return System.currentTimeMillis() + (2 * 60 * 1000); // 2 minutes
    }
}

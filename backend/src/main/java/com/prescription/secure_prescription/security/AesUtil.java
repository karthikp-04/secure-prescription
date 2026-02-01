package com.prescription.secure_prescription.security;

import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;

public class AesUtil {

    private static SecretKey secretKey;
    private static String encryptedAesKey; // AES key protected using RSA

    static {
        try {
            // 1️⃣ Generate AES key
            KeyGenerator gen = KeyGenerator.getInstance("AES");
            gen.init(128);
            secretKey = gen.generateKey();

            // 2️⃣ Encrypt AES key using RSA (Hybrid Encryption)
            encryptedAesKey = RsaUtil.encryptKey(secretKey.getEncoded());

        } catch (Exception e) {
            throw new RuntimeException("Error initializing AES key", e);
        }
    }

    public static String encrypt(String data) {
        try {
            Cipher cipher = Cipher.getInstance("AES");
            cipher.init(Cipher.ENCRYPT_MODE, secretKey);
            byte[] encrypted = cipher.doFinal(data.getBytes());
            return Base64.getEncoder().encodeToString(encrypted);
        } catch (Exception e) {
            throw new RuntimeException("Encryption error", e);
        }
    }

    public static String decrypt(String encryptedData) {
        try {
            // 🔑 Decrypt AES key using RSA
            byte[] aesBytes = RsaUtil.decryptKey(encryptedAesKey);
            SecretKey restoredKey = new SecretKeySpec(aesBytes, "AES");

            Cipher cipher = Cipher.getInstance("AES");
            cipher.init(Cipher.DECRYPT_MODE, restoredKey);

            byte[] decoded = Base64.getDecoder().decode(encryptedData);
            return new String(cipher.doFinal(decoded));
        } catch (Exception e) {
            throw new RuntimeException("Decryption error", e);
        }
    }
}

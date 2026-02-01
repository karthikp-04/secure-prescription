package com.prescription.secure_prescription.security;

import javax.crypto.Cipher;
import java.security.*;
import java.util.Base64;

public class RsaUtil {

    private static KeyPair keyPair;

    static {
        try {
            KeyPairGenerator gen = KeyPairGenerator.getInstance("RSA");
            gen.initialize(2048);
            keyPair = gen.generateKeyPair();
        } catch (Exception e) {
            throw new RuntimeException("RSA init failed", e);
        }
    }

    public static String encryptKey(byte[] aesKey) {
        try {
            Cipher cipher = Cipher.getInstance("RSA");
            cipher.init(Cipher.ENCRYPT_MODE, keyPair.getPublic());
            return Base64.getEncoder().encodeToString(cipher.doFinal(aesKey));
        } catch (Exception e) {
            throw new RuntimeException("RSA encryption failed", e);
        }
    }

    public static byte[] decryptKey(String encryptedKey) {
        try {
            Cipher cipher = Cipher.getInstance("RSA");
            cipher.init(Cipher.DECRYPT_MODE, keyPair.getPrivate());
            return cipher.doFinal(Base64.getDecoder().decode(encryptedKey));
        } catch (Exception e) {
            throw new RuntimeException("RSA decryption failed", e);
        }
    }
}

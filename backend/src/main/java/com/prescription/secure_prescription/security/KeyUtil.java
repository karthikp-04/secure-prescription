package com.prescription.secure_prescription.security;

import javax.crypto.spec.SecretKeySpec;

public class KeyUtil {

    public static SecretKeySpec deriveKey(String username) {
        String base = "MASTER_KEY_" + username;
        byte[] keyBytes = HashUtil.sha256(base)
                .substring(0, 16)
                .getBytes();
        return new SecretKeySpec(keyBytes, "AES");
    }
}

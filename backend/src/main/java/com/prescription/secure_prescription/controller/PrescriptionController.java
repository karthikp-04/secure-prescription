package com.prescription.secure_prescription.controller;

import com.prescription.secure_prescription.model.Prescription;
import com.prescription.secure_prescription.model.User;
import com.prescription.secure_prescription.repository.PrescriptionRepository;
import com.prescription.secure_prescription.repository.UserRepository;
import com.prescription.secure_prescription.security.HashUtil;
import com.prescription.secure_prescription.security.KeyUtil;
import com.prescription.secure_prescription.security.SignatureUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import com.prescription.secure_prescription.security.AesUtil;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/prescription")
public class PrescriptionController {

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private UserRepository userRepository;

    // ---------------- DOCTOR: CREATE PRESCRIPTION ----------------

    @PostMapping("/create")
    public String createPrescription(
            @RequestParam String username,
            @RequestParam String patientName,
            @RequestParam String medicine,
            @RequestParam String dosage) {

        User user = userRepository.findByUsername(username);

        if (user == null || !user.isAuthenticated() || !user.getRole().equals("DOCTOR")) {
            return "Access denied";
        }

        Prescription p = new Prescription();
        p.setPatientName(patientName);
        p.setMedicine(AesUtil.encrypt(medicine));
        p.setDosage(AesUtil.encrypt(dosage));
        p.setVerified(false);
        p.setCreatedBy(username);
        String dataToSign = patientName + p.getMedicine() + p.getDosage();

        String signature = HashUtil.sha256(dataToSign);

        p.setDigitalSignature(signature);


        prescriptionRepository.save(p);
        return "Prescription created successfully";
    }

    // ---------------- PHARMACIST: VERIFY PRESCRIPTION ----------------

    @PostMapping("/verify/{id}")
    public Object verifyPrescription(
            @PathVariable Long id,
            @RequestParam String username) {

        User user = userRepository.findByUsername(username);

        if (user == null || !user.isAuthenticated() ||
                !user.getRole().equals("PHARMACIST")) {
            return "Access denied";
        }

        Prescription p = prescriptionRepository.findById(id).orElse(null);
        if (p == null) {
            return "Prescription not found";
        }

        // 1️⃣ Verify integrity on ENCRYPTED data
        String dataToVerify =
                p.getPatientName() +
                        p.getMedicine() +
                        p.getDosage();

        String recomputed = HashUtil.sha256(dataToVerify);

        if (!recomputed.equals(p.getDigitalSignature())) {
            return "Prescription data tampered! Signature mismatch.";
        }

        // 2️⃣ Decrypt ONLY for response
        try {
            String decryptedMedicine = AesUtil.decrypt(p.getMedicine());
            String decryptedDosage = AesUtil.decrypt(p.getDosage());


            // 3️⃣ Only update VERIFIED flag
            p.setVerified(true);
            prescriptionRepository.save(p);

            // 4️⃣ RETURN SAFE DTO (NOT ENTITY)
            return Map.of(
                    "id", p.getId(),
                    "patientName", p.getPatientName(),
                    "medicine", decryptedMedicine,
                    "dosage", decryptedDosage
            );

        } catch (Exception e) {
            return "Decryption failed: possible tampering detected";
        }
    }



    // ---------------- ADMIN: VIEW ALL PRESCRIPTIONS ----------------

    @GetMapping("/doctor/view")
    public Object viewDoctorPrescriptions(@RequestParam String username) {

        User user = userRepository.findByUsername(username);

        if (user == null ||
                !user.isAuthenticated() ||
                !user.getRole().equals("DOCTOR")) {
            return "Access denied";
        }

        // ❌ NO DECRYPTION HERE
        return prescriptionRepository.findAll()
                .stream()
                .filter(p -> p.getCreatedBy().equals(username))
                .toList();
    }


    @GetMapping("/pending")
    public Object viewPendingPrescriptions(@RequestParam String username) {

        User user = userRepository.findByUsername(username);

        if (user == null || !user.isAuthenticated() || !user.getRole().equals("PHARMACIST")) {
            return "Access denied";
        }

        return prescriptionRepository.findAll()
                .stream()
                .filter(p -> !p.isVerified())
                .toList();
    }

    @GetMapping("/users/all")
    public Object getAllUsers(@RequestParam String username) {

        User admin = userRepository.findByUsername(username);

        if (admin == null || !admin.isAuthenticated() || !admin.getRole().equals("ADMIN")) {
            return "Access denied";
        }

        return userRepository.findAll()
                .stream()
                .map(u -> Map.of(
                        "username", u.getUsername(),
                        "role", u.getRole()
                ))
                .toList();
    }

    @GetMapping("/all")
    public Object getAllPrescriptions(@RequestParam String username) {

        User admin = userRepository.findByUsername(username);

        if (admin == null || !admin.isAuthenticated() || !admin.getRole().equals("ADMIN")) {
            return "Access denied";
        }

        return prescriptionRepository.findAll()
                .stream()
                .map(p -> {

                    String data =
                            p.getPatientName() +
                                    p.getMedicine() +
                                    p.getDosage();

                    String recomputedHash = HashUtil.sha256(data);

                    boolean integrityOk =
                            recomputedHash.equals(p.getDigitalSignature());

                    return Map.of(
                            "id", p.getId(),
                            "patientName", p.getPatientName(),
                            "createdBy", p.getCreatedBy(),
                            "verified", p.isVerified(),
                            "integrity", integrityOk ? "OK" : "TAMPERED"
                    );
                })
                .toList();
    }




}

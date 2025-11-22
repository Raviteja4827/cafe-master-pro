package com.restaurant.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.restaurant.entity.AdminEntity;
import com.restaurant.repository.AdminRepository;

@Service
public class AdminService {

	@Autowired
	AdminRepository adminRepository;

	// Admin Login
	public String loginAdmin(String email, String password) {
		Optional<AdminEntity> login = adminRepository.findByEmailAndPassword(email, password);
		if (login.isPresent()) {
			AdminEntity name = login.get();
			return "Welcome " + name.getName() + "🎉 Login Successful";
		} else {
			return "Invalid email or password";
		}
	}

	// password Change By Using AdminEmail or Username
	public String updatePassword(String email, String password) {
		Optional<AdminEntity> update = adminRepository.findByEmail(email);
		if (update.isPresent()) {
			AdminEntity admin = update.get();
			admin.setPassword(password);
			adminRepository.save(admin);
			return "Admin password updated successfully.";
		} else {
			return "Admin Email id Not Found";
		}
	}
}

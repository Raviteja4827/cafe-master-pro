package com.restaurant.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.restaurant.entity.AdminEntity;
import com.restaurant.entity.WaiterEntity;
import com.restaurant.service.AdminService;
import com.restaurant.service.WaiterService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

	@Autowired
	AdminService adminService;
	
	@Autowired
	WaiterService waiterService;
	//Admin Login
	@PostMapping("/login")
	public ResponseEntity<String> loginAdmin(@RequestBody AdminEntity admin) {
		String response = adminService.loginAdmin(admin.getEmail(), admin.getPassword());
		if (response.startsWith("Welcome")) {
			return ResponseEntity.ok(response);
		} else {
			return ResponseEntity.status(401).body(response);
		}
	}
	
	//Change Password By Using Email or Username
	@PutMapping("/update-password")
	public ResponseEntity<String> updatePassword(@RequestBody @Valid AdminEntity adminEntity) {
		String updatePassword=adminService.updatePassword(adminEntity.getEmail(), adminEntity.getPassword());
		if(updatePassword.contains("successfully")) {
    		return ResponseEntity.ok(updatePassword);
    	}else {
    		return ResponseEntity.status(401).body(updatePassword);
    	}
	}
	//Get All Pending Status
	@GetMapping("/pending-waiters")
	public ResponseEntity<List<WaiterEntity>> getAllPendingWaiters() {
		List<WaiterEntity> pendingWaiter=waiterService.getPendingWaiters();	
		return ResponseEntity.ok(pendingWaiter);
	}
	// Approve waiter by ID
    @PutMapping("/approve/{id}")
    public ResponseEntity<String> approveWaiter(@PathVariable int id) {
        String msg = waiterService.approveWaiter(id);
        return ResponseEntity.ok(msg);
    }

    	// Reject waiter by ID
    @PutMapping("/reject/{id}")
    public ResponseEntity<String> rejectWaiter(@PathVariable int id) {
        String msg = waiterService.rejectWaiter(id);
        return ResponseEntity.ok(msg);
    }

}

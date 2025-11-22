package com.restaurant.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.restaurant.dto.WaiterDTO;
import com.restaurant.entity.WaiterEntity;
import com.restaurant.service.WaiterService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/waiters")
@Validated
public class WaiterController {

    @Autowired
    WaiterService waiterService;
    	//Waiter Registration
    @PostMapping("/register")
    public ResponseEntity<String> waiterRegistration(@RequestBody @Valid WaiterDTO waiterDTO) {
        WaiterEntity savedWaiter = waiterService.waiterRegister(waiterDTO);
        return ResponseEntity.ok("Congratulations " + waiterDTO.getName() + " 🎉 Your Registration is Successful. Waiting for Admin Approval!");
    }
    	//Waiter Login
    @PostMapping("/login")
    public ResponseEntity<String> waiterLogin(@RequestBody WaiterDTO waiterDTO) {
        String response = waiterService.waiterLogin(waiterDTO.getEmail(), waiterDTO.getPassword());
        if (response.contains("Welcome")) {
            return ResponseEntity.ok(response);
        } else if (response.contains("pending")) {
            return ResponseEntity.status(403).body(response);
        } else {
            return ResponseEntity.status(401).body(response);
        }
    }
    	//Update Password
    @PutMapping("/update-password")
    public ResponseEntity<String> updatePassword(@RequestBody @Valid WaiterEntity waiterEntity) {
    	String updatePassword=waiterService.updatePassword(waiterEntity.getEmail(), waiterEntity.getPassword());
    	if(updatePassword.contains("successfully")) {
    		return ResponseEntity.ok(updatePassword);
    	}else {
    		return ResponseEntity.status(401).body(updatePassword);
    	}
    	
    }
}

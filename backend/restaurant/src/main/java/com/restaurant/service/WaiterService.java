package com.restaurant.service;

import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.restaurant.dto.WaiterDTO;
import com.restaurant.entity.WaiterEntity;
import com.restaurant.repository.WaiterRepository;

@Service
public class WaiterService {

	@Autowired
	private WaiterRepository waiterRepository;

	@Autowired
	private ModelMapper modelMapper;

	// Waiter Registration
	public WaiterEntity waiterRegister(WaiterDTO waiterDTO) {
		WaiterEntity waiterEntity = new WaiterEntity();
		waiterEntity.setName(waiterDTO.getName());
		waiterEntity.setEmail(waiterDTO.getEmail());
		waiterEntity.setPassword(waiterDTO.getPassword());
		waiterEntity.setMobile(waiterDTO.getMobile());
		waiterEntity.setStatus("PENDING");
		return waiterRepository.save(waiterEntity);
	}

	// Waiter Login
	public String waiterLogin(String email, String password) {
		Optional<WaiterEntity> waiterOpt = waiterRepository.findByEmailAndPassword(email, password);

		if (waiterOpt.isPresent()) {
			WaiterEntity waiter = waiterOpt.get();
			if ("APPROVED".equalsIgnoreCase(waiter.getStatus())) {
				return "Welcome " + waiter.getName() + " 🎉 Login Successful";
			} else if ("PENDING".equalsIgnoreCase(waiter.getStatus())) {
				return "Your account is pending approval by Admin.";
			} else {
				return "Your account status: " + waiter.getStatus();
			}
		} else {
			return "Invalid email or password";
		}
	}

	// Get all Pending Status
	public List<WaiterEntity> getPendingWaiters() {
		List<WaiterEntity> status = waiterRepository.findByStatus("Pending");
		return status;
	}

	// Approve waiter
	public String approveWaiter(int id) {
		Optional<WaiterEntity> waiter = waiterRepository.findById(id);
		if (waiter.isPresent()) {
			WaiterEntity update = waiter.get();
			update.setStatus("Approved");
			waiterRepository.save(update);
			return "Waiter approved successfully. Waiter name is :" + update.getName();
		} else {
			return "Waiter not found with ID: " + id;
		}
	}

	// Reject waiter
	public String rejectWaiter(int id) {
		Optional<WaiterEntity> waiter = waiterRepository.findById(id);
		if (waiter.isPresent()) {
			WaiterEntity update = waiter.get();
			update.setStatus("Rejected");
			waiterRepository.save(update);
			return "Waiter rejected: " + update.getName();
		} else {
			return "Waiter not found with ID: " + id;
		}
	}
	// Update Waiter Password Using Email
	public String updatePassword(String email, String newPassword) {
	    Optional<WaiterEntity> update = waiterRepository.findByEmail(email);
	    if (update.isPresent()) {
	        WaiterEntity waiter = update.get();
	        waiter.setPassword(newPassword);
	        waiterRepository.save(waiter);
	        return "Waiter password updated successfully. Waiter name: " + waiter.getName();
	    } else {
	        return "Waiter email ID not found";
	    }
	}

}

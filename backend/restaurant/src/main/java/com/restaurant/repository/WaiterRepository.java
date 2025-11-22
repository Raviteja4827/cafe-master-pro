package com.restaurant.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.restaurant.entity.WaiterEntity;
@Repository
public interface WaiterRepository extends JpaRepository<WaiterEntity, Integer>{
	
	//Login Waiter
    Optional<WaiterEntity> findByEmailAndPassword(String email, String password );
    
    //find waiter pending status
    List<WaiterEntity> findByStatus(String status);
    
    //update Password
    Optional<WaiterEntity> findByEmail(String email);
}

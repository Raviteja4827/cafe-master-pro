package com.restaurant.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.restaurant.entity.AdminEntity;

@Repository
public interface AdminRepository extends JpaRepository<AdminEntity, Integer> {
	//Admin login
	Optional<AdminEntity> findByEmailAndPassword(String email, String password);
	//Change Password Using Emailid(or) Username
	Optional<AdminEntity> findByEmail(String email);
}

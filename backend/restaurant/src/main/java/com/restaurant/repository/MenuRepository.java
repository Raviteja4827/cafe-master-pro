package com.restaurant.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.restaurant.entity.MenuEntity;
@Repository
public interface MenuRepository extends JpaRepository<MenuEntity, Integer>{
	//Get All
	//List<MenuEntity> findAll();
	//Remove Menu item
	//Optional<MenuEntity> removeMenuItem(int id);
}

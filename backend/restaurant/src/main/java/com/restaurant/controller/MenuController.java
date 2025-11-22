package com.restaurant.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.restaurant.dto.MenuDTO;
import com.restaurant.entity.MenuEntity;
import com.restaurant.service.MenuService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/menu")
public class MenuController {

	@Autowired
	private MenuService menuService;
	//Add Menu Items
	@PostMapping("/add")
	public ResponseEntity<String> addMenuItems(@RequestBody @Valid MenuDTO menuDTO) {
		MenuEntity addMenu = menuService.addMenuItems(menuDTO);
		return ResponseEntity.ok(addMenu.getItemName() + " Added Successfully");

	}
	//get All Items
	@GetMapping("/all")
	public List<MenuEntity> getAllMenuItems() {
		List<MenuEntity> allItems=menuService.findAllMenuItems();
		return allItems;
	}
	//Delete Item By using Id
	@DeleteMapping("/delete-item/{id}")
	public ResponseEntity<String> removeMenuItem(@PathVariable int id) {
		String delete=menuService.removeMenuItem(id);
		return ResponseEntity.ok(delete);
	}
}

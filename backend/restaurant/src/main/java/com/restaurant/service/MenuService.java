package com.restaurant.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.restaurant.dto.MenuDTO;
import com.restaurant.entity.MenuEntity;
import com.restaurant.repository.MenuRepository;

@Service
public class MenuService {
	@Autowired
	MenuRepository menuRepository;
	
	//Add Memu Items
	public MenuEntity addMenuItems(@RequestBody MenuDTO menuDTO) {
		MenuEntity addMenu=new MenuEntity();
		addMenu.setItemName(menuDTO.getItemName());
		addMenu.setDescription(menuDTO.getDescription());
		addMenu.setPrice(menuDTO.getPrice());
		addMenu.setCategory(menuDTO.getCategory());
		addMenu.setAvailabilityStatus("Avaliable");
		return menuRepository.save(addMenu);
	}
	//find all
	public List<MenuEntity> findAllMenuItems() {
		return menuRepository.findAll();
	}
	//Delete menu Item by using id
	public String removeMenuItem(int id) {
	    Optional<MenuEntity> menu = menuRepository.findById(id);
	    MenuEntity name=menu.get();
	    if(menu.isPresent()) {
	        menuRepository.deleteById(id);
	        
	        return "Menu Item name: "+name.getItemName() +" Deleted Successfully";
	    } else {
	        return "Menu Item Not Found";
	    }
	}

}

package com.restaurant.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MenuDTO {
	private int id;
	@NotBlank(message = "Item-name field required")
	private String itemName;
	@NotBlank(message = "Description field required")
	private String description;
	@NotNull(message = "Price field required")
	@Positive(message = "Price must be greater than 0")
	private Double price;
	@NotBlank(message = "Category field required")
	private String category;
	private String availabilityStatus;
}

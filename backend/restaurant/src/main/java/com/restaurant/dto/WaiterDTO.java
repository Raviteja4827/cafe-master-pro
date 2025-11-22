package com.restaurant.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WaiterDTO {

    private int id;

    @NotBlank(message = "name field required")
    private String name;

    @NotBlank(message = "email field required")
    @Email(message = "enter valid email id")
    private String email;

    @NotBlank(message = "password field required")
    @Size(min = 8, message = "password must be at least 8 characters")
    private String password;

    @NotBlank(message = "mobile number field required")
    @Pattern(regexp = "^[6-9]\\d{9}$", message = "enter valid 10-digit mobile number starting with 6-9")
    private String mobile;
    
    private String status;
}

package com.restaurant.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.restaurant.dto.OrderDTO;
import com.restaurant.entity.OrderEntity;
import com.restaurant.service.OrderService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // if needed
public class OrderController {

    private final OrderService orderService;

    // Create new order
    @PostMapping("/create")
    public ResponseEntity<String> createOrder(@RequestBody @Valid OrderDTO dto) {
        OrderEntity saved = orderService.createOrder(dto);
        return ResponseEntity.ok("Order created for Table " + saved.getTableNo());
    }

    // Get all orders (for admin/kitchen)
    @GetMapping("/all")
    public List<OrderEntity> getAllOrders() {
        return orderService.getAllOrders();
    }

    // Get only pending orders (for waiter dashboard)
    @GetMapping("/pending")
    public List<OrderEntity> getPendingOrders() {
        return orderService.getPendingOrders();
    }

    // Update status: Pending -> Preparing -> Served
    @PutMapping("/update-status/{id}")
    public ResponseEntity<String> updateStatus(@PathVariable Integer id,
                                               @RequestParam String status) {
        OrderEntity updated = orderService.updateStatus(id, status);
        return ResponseEntity.ok("Order " + updated.getId() + " updated to " + updated.getStatus());
    }
}

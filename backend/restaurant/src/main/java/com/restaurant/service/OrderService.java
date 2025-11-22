package com.restaurant.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.restaurant.dto.OrderDTO;
import com.restaurant.entity.OrderEntity;
import com.restaurant.repository.OrderRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {

    private final OrderRepository orderRepository;

    // Create Order
    public OrderEntity createOrder(OrderDTO dto) {
        OrderEntity order = new OrderEntity();
        order.setTableNo(dto.getTableNo());
        order.setItemName(dto.getItemName());
        order.setQuantity(dto.getQuantity());
        // status default will come from @PrePersist in entity
        return orderRepository.save(order);
    }

    // Get All Orders
    public List<OrderEntity> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get Only Pending Orders
    public List<OrderEntity> getPendingOrders() {
        return orderRepository.findByStatus("Pending");
    }

    // Update Order Status
    public OrderEntity updateStatus(Integer id, String newStatus) {
        OrderEntity order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
        order.setStatus(newStatus);
        return orderRepository.save(order);
    }
}

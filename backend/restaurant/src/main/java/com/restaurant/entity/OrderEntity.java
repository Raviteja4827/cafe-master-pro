package com.restaurant.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "orders")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String tableNo;
    private String itemName;
    private int quantity;

    private String status; // Pending, Preparing, Served

    @PrePersist
    public void setDefaultStatus() {
        if (this.status == null) {
            this.status = "Pending";
        }
    }
}

package com.ecommerce.store.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequest {
    private String customerName;
    private String email;
    private String address;
    private String paymentMethod;
    private List<CartItemDTO> items;
}

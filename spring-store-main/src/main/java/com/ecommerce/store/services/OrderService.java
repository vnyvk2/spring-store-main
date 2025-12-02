package com.ecommerce.store.services;

import com.ecommerce.store.dtos.OrderRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Service
public class OrderService {
    private final CartService cartService;

    public OrderService(CartService cartService) {
        this.cartService = cartService;
    }

    public Map<String, Object> processCheckout(OrderRequest orderRequest) {
        // Calculate total
        BigDecimal total = cartService.getTotal();

        // In a real application, you would:
        // 1. Save order to database
        // 2. Process payment with payment gateway
        // 3. Send confirmation email
        // 4. Update inventory

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("orderId", System.currentTimeMillis());
        response.put("customerName", orderRequest.getCustomerName());
        response.put("email", orderRequest.getEmail());
        response.put("total", total);
        response.put("paymentMethod", orderRequest.getPaymentMethod());
        response.put("message", "Order placed successfully!");

        // Clear cart after successful checkout
        cartService.clearCart();

        return response;
    }
}

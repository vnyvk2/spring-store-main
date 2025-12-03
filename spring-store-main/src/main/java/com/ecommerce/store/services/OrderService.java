package com.ecommerce.store.services;

import com.ecommerce.store.dtos.OrderRequest;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Service
public class OrderService {
    private final CartService cartService;
    private final io.micrometer.core.instrument.MeterRegistry meterRegistry;

    public OrderService(CartService cartService, io.micrometer.core.instrument.MeterRegistry meterRegistry) {
        this.cartService = cartService;
        this.meterRegistry = meterRegistry;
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

        // Increment order completed metric
        meterRegistry.counter("order_completed_total").increment();

        // Clear cart after successful checkout
        cartService.clearCart();

        return response;
    }
}

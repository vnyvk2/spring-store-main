package com.ecommerce.store.controllers;

import com.ecommerce.store.dtos.OrderRequest;
import com.ecommerce.store.services.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<Map<String, Object>> checkout(@RequestBody OrderRequest orderRequest) {
        Map<String, Object> result = orderService.processCheckout(orderRequest);
        return ResponseEntity.ok(result);
    }
}

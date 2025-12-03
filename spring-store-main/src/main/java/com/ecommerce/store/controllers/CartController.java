package com.ecommerce.store.controllers;

import com.ecommerce.store.dtos.CartItemDTO;
import com.ecommerce.store.services.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {
    private final CartService cartService;
    private final io.micrometer.core.instrument.MeterRegistry meterRegistry;

    public CartController(CartService cartService, io.micrometer.core.instrument.MeterRegistry meterRegistry) {
        this.cartService = cartService;
        this.meterRegistry = meterRegistry;
    }

    @PostMapping("/add")
    public ResponseEntity<CartItemDTO> addToCart(@RequestBody Map<String, Object> request) {
        Long productId = Long.valueOf(request.get("productId").toString());
        Integer quantity = Integer.valueOf(request.get("quantity").toString());

        CartItemDTO cartItem = cartService.addToCart(productId, quantity);

        // Track cart addition
        meterRegistry.counter("cart_additions_total").increment();

        return ResponseEntity.ok(cartItem);
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getCart() {
        List<CartItemDTO> items = cartService.getCartItems();
        BigDecimal total = cartService.getTotal();

        Map<String, Object> response = new HashMap<>();
        response.put("items", items);
        response.put("total", total);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable Long productId) {
        cartService.removeFromCart(productId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart() {
        cartService.clearCart();
        return ResponseEntity.ok().build();
    }
}

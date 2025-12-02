package com.ecommerce.store.services;

import com.ecommerce.store.dtos.CartItemDTO;
import com.ecommerce.store.entities.Product;
import com.ecommerce.store.entities.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.context.annotation.SessionScope;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@SessionScope
public class CartService {
    private final ProductRepository productRepository;
    private final List<CartItemDTO> cartItems = new ArrayList<>();

    public CartService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public CartItemDTO addToCart(Long productId, Integer quantity) {
        Optional<Product> productOpt = productRepository.findById(productId);
        if (productOpt.isEmpty()) {
            throw new RuntimeException("Product not found");
        }

        Product product = productOpt.get();

        // Check if product already in cart
        Optional<CartItemDTO> existingItem = cartItems.stream()
                .filter(item -> item.getProductId().equals(productId))
                .findFirst();

        if (existingItem.isPresent()) {
            // Update quantity
            CartItemDTO item = existingItem.get();
            item.setQuantity(item.getQuantity() + quantity);
            item.setSubtotal(item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
            return item;
        } else {
            // Add new item
            BigDecimal subtotal = product.getPrice().multiply(BigDecimal.valueOf(quantity));
            CartItemDTO newItem = new CartItemDTO(
                    product.getId(),
                    product.getName(),
                    product.getPrice(),
                    quantity,
                    subtotal);
            cartItems.add(newItem);
            return newItem;
        }
    }

    public List<CartItemDTO> getCartItems() {
        return new ArrayList<>(cartItems);
    }

    public void removeFromCart(Long productId) {
        cartItems.removeIf(item -> item.getProductId().equals(productId));
    }

    public void clearCart() {
        cartItems.clear();
    }

    public BigDecimal getTotal() {
        return cartItems.stream()
                .map(CartItemDTO::getSubtotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}

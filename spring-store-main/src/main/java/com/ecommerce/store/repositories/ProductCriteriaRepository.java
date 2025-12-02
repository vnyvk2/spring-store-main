package com.ecommerce.store.repositories;

import java.math.BigDecimal;
import java.util.List;

import com.ecommerce.store.entities.Product;

public interface ProductCriteriaRepository {
    List<Product> findProductsByCriteria(String name, BigDecimal minPrice, BigDecimal maxPrice);
}

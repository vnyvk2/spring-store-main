package com.ecommerce.store.repositories;

import org.springframework.data.repository.CrudRepository;

import com.ecommerce.store.entities.Address;

public interface AddressRepository extends CrudRepository<Address, Long> {
}
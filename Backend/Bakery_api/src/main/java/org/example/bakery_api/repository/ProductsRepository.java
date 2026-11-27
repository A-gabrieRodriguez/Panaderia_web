package org.example.bakery_api.repository;

import org.example.bakery_api.models.entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ProductsRepository extends JpaRepository<Product, UUID> {
    Optional<Product> findAllByNameProduct(String name);
    Optional<Product> findAllById(UUID id);
}

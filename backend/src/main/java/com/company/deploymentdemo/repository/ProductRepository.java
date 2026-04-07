package com.company.deploymentdemo.repository;

import com.company.deploymentdemo.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}

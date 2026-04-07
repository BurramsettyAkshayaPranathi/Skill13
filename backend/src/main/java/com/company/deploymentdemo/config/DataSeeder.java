package com.company.deploymentdemo.config;

import com.company.deploymentdemo.model.Product;
import com.company.deploymentdemo.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository productRepository) {
        return args -> {
            if (productRepository.count() == 0) {
                productRepository.save(new Product("Laptop", "High performance developer laptop", 85000.0));
                productRepository.save(new Product("Phone", "5G enabled business phone", 42000.0));
                productRepository.save(new Product("Monitor", "27-inch IPS monitor for office use", 18500.0));
            }
        };
    }
}

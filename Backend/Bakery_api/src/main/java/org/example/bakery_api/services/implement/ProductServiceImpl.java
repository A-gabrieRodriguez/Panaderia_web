package org.example.bakery_api.services.implement;

import lombok.AllArgsConstructor;
import org.example.bakery_api.models.dtos.request.products.UpdateProducto;
import org.example.bakery_api.models.dtos.request.products.CreateProductRequest;
import org.example.bakery_api.models.dtos.response.ProductResponse;
import org.example.bakery_api.models.entities.Product;
import org.example.bakery_api.repository.ProductsRepository;
import org.example.bakery_api.services.ProductsService;
import org.example.bakery_api.utils.mappers.ProductMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class ProductServiceImpl implements ProductsService {
    private final ProductsRepository productsRepository;
    private final ProductMapper productMapper;


    @Override
    public ProductResponse createProduct(CreateProductRequest createProductRequest) {
        // Implementation for creating a product
        Product product = productMapper.toEntity(createProductRequest);
        Product savedProduct = productsRepository.save(product);

        return productMapper.toResponseDTO(savedProduct);
    }

    @Override
    public ProductResponse getProduct(UUID productId) {
        Product product = productsRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + productId));
        return productMapper.toResponseDTO(product);
    }

    @Override
    public List<ProductResponse> getAllProducts() {
        List<Product> products = productsRepository.findAll();
        return products.stream()
                .map(productMapper::toResponseDTO)
                .toList();
    }

    @Override
    public ProductResponse updateProducto(UpdateProducto updateProducto) {
        return null;
    }
}

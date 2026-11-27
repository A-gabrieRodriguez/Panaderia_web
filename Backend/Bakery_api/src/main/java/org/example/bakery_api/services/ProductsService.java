package org.example.bakery_api.services;

import org.example.bakery_api.models.dtos.request.products.UpdateProducto;
import org.example.bakery_api.models.dtos.request.products.CreateProductRequest;
import org.example.bakery_api.models.dtos.response.DeleteProductResponse;
import org.example.bakery_api.models.dtos.response.ProductResponse;

import java.util.List;
import java.util.UUID;

public interface ProductsService {
    ProductResponse createProduct(CreateProductRequest createProductRequest);
    ProductResponse getProduct(UUID productId);
    List<ProductResponse> getAllProducts();
    ProductResponse updateProduct(UpdateProducto updateProducto);
    DeleteProductResponse deleteProduct(UUID productId);
}

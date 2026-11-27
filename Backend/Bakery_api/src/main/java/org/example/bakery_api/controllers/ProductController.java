package org.example.bakery_api.controllers;

import org.example.bakery_api.models.dtos.request.products.CreateProductRequest;
import org.example.bakery_api.models.dtos.request.products.UpdateProducto;
import org.example.bakery_api.models.dtos.response.DeleteProductResponse;
import org.example.bakery_api.models.dtos.response.ProductResponse;
import org.example.bakery_api.models.entities.Product;
import org.example.bakery_api.services.ProductsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    private final ProductsService productService;

    public ProductController(ProductsService productService) {
        this.productService = productService;
    }

    @PostMapping("/new-product")
    public ResponseEntity<ProductResponse> NewProduct(@RequestBody CreateProductRequest request){
        ProductResponse productResponse = productService.createProduct(request);
        return ResponseEntity.ok(productResponse);
    }

    @GetMapping("/get-all-products")
    public ResponseEntity<?> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @PutMapping("/update-products")
    public ResponseEntity<?> updateProduct(@RequestBody UpdateProducto request){
        ProductResponse productResponse = productService.updateProduct(request);
        return ResponseEntity.ok(productResponse);
    }

    @DeleteMapping("/delete-product/{id}")
    public ResponseEntity<DeleteProductResponse> deleteProduct(
            @PathVariable UUID id
    ) {
        return ResponseEntity.ok(
                productService.deleteProduct(id)
        );
    }
}

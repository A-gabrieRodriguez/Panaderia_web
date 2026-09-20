package org.example.bakery_api.controllers;

import org.example.bakery_api.models.dtos.request.products.CreateProductRequest;
import org.example.bakery_api.models.dtos.response.ProductResponse;
import org.example.bakery_api.models.entities.Product;
import org.example.bakery_api.services.ProductsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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
}

package org.example.bakery_api.models.dtos.request.products;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateProductRequest {
    //It must be validated that the name of the product is not empty, the price is not empty and the category is not empty
    //and add description of problem name
    @NotBlank(message = "Product name is required")
    private String nameProduct;
    private String description;
    @NotBlank(message = "Product price is required")
    private Double price;
    private Integer stock;
    private String image;
    @NotBlank(message = "Product category is required")
    private String category;
}

package org.example.bakery_api.models.dtos.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {
    private UUID id;
    private String nameProduct;
    private String description;
    private Double price;
    private Integer stock;
    private String image;
    private String category;
}

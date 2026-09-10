package org.example.bakery_api.utils.mappers;

import org.example.bakery_api.models.dtos.request.products.UpdateProducto;
import org.example.bakery_api.models.dtos.request.products.CreateProductRequest;
import org.example.bakery_api.models.dtos.response.ProductResponse;
import org.example.bakery_api.models.entities.Product;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    //CreateProductRequest -> Product
    @Mapping(target = "id", ignore = true) // Ignoring the "id" field when mapping from CreateProductRequest to Product
    Product toEntity(CreateProductRequest request);

    // Product -> CreateProduct
    ProductResponse toResponseDTO(Product product);

    //List<Product> -> List<ProductResponse>
    List<ProductResponse> toResponseList(List<Product> products);

    //Update Product
    ProductResponse toEntity(UpdateProducto productResponse);
}

package org.example.bakery_api.models.dtos.request.customer;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerCreateRequest {

    @NonNull
    @NotBlank(message = "Customer's name is required")
    private String name;

    @NonNull
    @NotBlank(message = "Customer's email is required")
    private String email;

    @NonNull
    @NotBlank(message = "Customer's password is required")
    private String password;

    private String phone;
    private String address;

}

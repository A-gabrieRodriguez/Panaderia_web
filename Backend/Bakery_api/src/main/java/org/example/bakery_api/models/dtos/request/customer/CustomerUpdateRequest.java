package org.example.bakery_api.models.dtos.request.customer;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerUpdateRequest {
    private UUID id;
    private String name;
    private String email;
    private String password;
    private String phone;
    private String address;
}

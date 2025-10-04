package com.travel_platform.travel_platform.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class UserDTO {
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String mobile;
}

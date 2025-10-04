package com.travel_platform.travel_platform.exception;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
@Data
@AllArgsConstructor
@NoArgsConstructor

public class ErrorDetails {
    private LocalDateTime timestamp;
    private int status;
    private String message;
}
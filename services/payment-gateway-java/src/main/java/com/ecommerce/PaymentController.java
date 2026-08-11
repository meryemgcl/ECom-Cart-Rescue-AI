package com.ecommerce;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/v1/checkout")
public class PaymentController {

    // Simulates an enterprise payment gateway that fails and drops connection (504 Timeout)
    @PostMapping("/process")
    public ResponseEntity<String> processPayment(@RequestBody String paymentDetails) {
        try {
            // Deliberately freezing the thread to simulate a third-party bank API timeout
            Thread.sleep(14000); 
            
            // In reality, this would be wrapped in Resilience4J circuit breaker
            // that throws a TimeoutException, resulting in a 504 Gateway Timeout.
            return ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT).body("Connection to Bank_API_X timed out.");
            
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
